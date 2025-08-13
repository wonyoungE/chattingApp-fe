import React, { useEffect, useState } from "react";
import socket from "../../server";
import { Button } from "@mui/base/Button";
import MessageContainer from "../../components/MessageContainer/MessageContainer";
import InputField from "../../components/InputField/InputField";
import "./ChatPageStyle.css";
import { useNavigate, useParams } from "react-router-dom";

const ChatPage = ({ user }) => {
  const navigate = useNavigate();
  const { id } = useParams(); // url에서 유저가 참여한 방의 아이디 가져오기, 구조분해
  const [messageList, setMessageList] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    // 메세지 오는 거 듣기 (서버가 보냄)
    // 메세지 받을 때마다 list에 담기
    socket.on("message", (res) => {
      console.log("message", res);
      setMessageList((prevState) => prevState.concat(res));
    });

    // 채팅방 참여했다고 보내기
    socket.emit("joinRoom", id, (res) => {
      if (res && res.ok) {
        console.log("채팅방 참여 성공", res);
      } else {
        console.log("참여 실패", res);
      }
    });
  }, []);

  // onSubmit 이벤트가 발생할 때 호출될 거임
  // onSubmit은 자꾸 웹페이지를 새로고침하려고 함..
  const sendMessage = (event) => {
    event.preventDefault(); // 새로고침 막기
    // 입력받은 메세지 보내기
    socket.emit("sendMessage", message, (resp) => {
      console.log("sendMessage resp", resp);
    });

    // 메시지 보낸 후 입력창 비우기
    setMessage("");
  };

  // 채팅방 나가기
  const leaveRoom = () => {
    socket.emit("leaveRoom", user, (res) => {
      if (res.ok) navigate("/"); // 다시 채팅방 리스트 페이지로 돌아가기
    });
  };

  return (
    <div>
      <div className="App">
        <nav>
          <Button onClick={leaveRoom} className="back-button">
            ←
          </Button>
          <div className="nav-user">{user.name}</div>
        </nav>
        <div>
          {messageList.length > 0 ? (
            <MessageContainer messageList={messageList} user={user} />
          ) : null}
        </div>
        <InputField
          message={message}
          setMessage={setMessage}
          sendMessage={sendMessage}
        />
      </div>
    </div>
  );
};

export default ChatPage;
