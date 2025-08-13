import { io } from "socket.io-client";

// 연결하고 싶은 백엔드 주소로 연결할 소켓 만들기
const socket = io("http://localhost:5001");

// 내보내기 -> 원하는 곳에서 socket 사용 가능
export default socket;
