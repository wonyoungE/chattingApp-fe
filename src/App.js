import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import socket from "./server";
import RoomListPage from "./pages/RoomListPage/RoomListPage";
import ChatPage from "./pages/ChatPage/ChatPage";

function App() {
  const [user, setUser] = useState(null);
  const [rooms, setRooms] = useState([]); // 채팅방 목록 상태 함수

  useEffect(() => {
    // 채팅방 목록 받아오기
    socket.on("rooms", (rooms) => {
      setRooms(rooms);
    });

    askUserName(); // 이름 받기
  }, []);

  const askUserName = () => {
    const userName = prompt("이름을 입력해주세요.");
    console.log("이름은", userName);

    // 말할 때는 emit(대화의 제목, 보낼 내용, 콜백함수)
    // emit이 잘 처리되면 콜백함수로 응답 받기 가능
    // 프롬프트로 입력받은 userName을 백에 보냄
    socket.emit("login", userName, (resp) => {
      if (resp?.ok) {
        setUser(resp.data);
      }
      console.log("resp", resp);
    });
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/" element={<RoomListPage rooms={rooms} />} />
        <Route exact path="/room/:id" element={<ChatPage user={user} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
