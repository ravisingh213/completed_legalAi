/* eslint-disable */
/* eslint-disable no-console */

import React, { useState } from "react";
import "../styles/Chat.scss";
import TypewriterEffect from "../../components/TypewriterEffect";

import {
  Button,
  Input,
  Row,
  Col,
  Card,
  Typography,
  Space,
  Form,
  Skeleton,
} from "antd";
import {
  LinkOutlined,
  ArrowUpOutlined,
  MessageOutlined,
  BulbOutlined,
  CodeOutlined,
  DiffOutlined,
  GlobalOutlined,
  EnvironmentOutlined,
  AudioOutlined,
  PlusCircleOutlined,
} from "@ant-design/icons";
import { Link, useLocation } from "react-router-dom";
import logoLI from "../../li-logo.png";
import SidePanel from "../shared/SidePanel";
import Header from "../shared/Header";
import { useEffect, useRef } from "react";
import axios from "axios";
import { MarkdownUtils } from "../../utils/md.mapper";
import { useToken } from "../../context/TokenContext";
import apiConfig from "../../utils/apiConfig";

const { Text } = Typography;
const { TextArea } = Input;

function Chat() {
  const [chatForm] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [chatId, setChatId] = useState(null);
  const [question, setQuestion] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [openPreviousChat, setOpenPreviousChat] = useState(false);
  const [selectedKey, setSelectedKey] = useState(null);
  const location = useLocation();
  const chatContainerRef = useRef(null);
  const { decodedToken } = useToken();

  console.log("decodedToken", decodedToken);

  const refreshChat = () => {
    setOpenPreviousChat(false);
    setMessages([]);
    setChatId(null);
    setQuestion("");
    setSelectedKey(null);
    chatForm.resetFields();
  };

  const handleSubmit = async (values) => {
    const userMessage = values.query;
    // values.user_id = "admin";
    setQuestion(userMessage);
    setOpenPreviousChat(false);
    setLoading(true);

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL_BACK}/document_llm_query`,
        values
      );
      const aiResponse = response.data.response;

      if (decodedToken) {
        const chat = {
          userId: decodedToken?.id,
          chatId: chatId,
          userContent: userMessage,
          aiResponse: aiResponse,
        };

        const chatResponse = await apiConfig.post("/chat", chat);

        setChatId(chatResponse.data.data._id);
        setSelectedKey(chatResponse.data.data._id);

        setChatHistory((prevHistory) => {
          const filteredHistory = chatId
            ? prevHistory.filter((chat) => chat._id !== chatId)
            : prevHistory;

          return [chatResponse.data.data, ...filteredHistory];
        });
      }

      // Add both messages to chat history
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          user_id: "user",
          chat_id: "null",
          userContent: userMessage,
          aiResponse: aiResponse,
        },
      ]);
      // setChatResponse(aiResponse);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      chatForm.resetFields();
      setLoading(false);
    }
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [loading, messages]);

  useEffect(() => {
    const fetchChatHistory = async () => {
      try {
        const response = await apiConfig.get(`/chat/${decodedToken?.id}`);
        setChatHistory(response?.data?.data);
      } catch (error) {
        console.error("Error fetching chat history:", error);
      }
    };

    if (decodedToken?.id) {
      fetchChatHistory();
    }
  }, [decodedToken?.id]);

  console.log("chatid", chatId);

  return (
    <div className="chat-container">
      {location?.pathname !== "/chat" && (
        <SidePanel
          refreshChat={refreshChat}
          chatHistory={chatHistory}
          setMessages={setMessages}
          setQuestion={setQuestion}
          setOpenPreviousChat={setOpenPreviousChat}
          setChatId={setChatId}
          setSelectedKey={setSelectedKey}
          selectedKey={selectedKey}
        />
      )}

      <div className="right-section">
        {<Header />}

        {question && (
          //    <div className='chatbox-front messages-txt'>
          //   <div className='chat-dashboard'>

          //       <div className='user-message'>
          //         {question}
          //       </div>

          //       <div className='site-message'>
          //           <div className='sitelogo'><img src={logoLI} /></div>
          //           {
          //             chatResponse ?  <div className='txt-msg'>
          //             {chatResponse}
          //         </div> : <Skeleton active />
          //           }

          //       </div>

          //   </div>
          // </div>
          <div className="chatbox-front messages-txt" ref={chatContainerRef}>
            <div className="chat-dashboard">
              {messages.map((message, index) => (
                <div key={index}>
                  <div className="user-message">
                    {!openPreviousChat ? (
                      <TypewriterEffect
                        texts={[message.userContent]}
                        chatContainerRef={chatContainerRef}
                      />
                    ) : (
                      message.userContent
                    )}
                  </div>
                  <div className="site-message">
                    <div className="sitelogo">
                      <img src={logoLI} alt="Logo" />
                    </div>
                    <div className="txt-msg">
                      {!message._id ? (
                        <TypewriterEffect
                          texts={[
                            MarkdownUtils.markdownToHtml(message.aiResponse),
                          ]}
                          chatContainerRef={chatContainerRef}
                        />
                      ) : (
                        <div
                          dangerouslySetInnerHTML={{
                            __html: MarkdownUtils.markdownToHtml(
                              message.aiResponse
                            ),
                          }}
                        ></div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {loading ? <Skeleton active /> : null}
            </div>
          </div>
        )}

        {!question && (
          <div className="chatbox-front">
            <div className="chat-dashboard">
              {/* <div className="logoli">
      {" "}
      <img src={logoLI} />
    </div> */}
              <Row>
                {/* <Col span={6}>
                        <Card className='card-box'>
                            <Link to={"/messages"}>
                                <MessageOutlined className='pinkColor' />
                                <p>Message to confort friend</p>
                            </Link>
                        </Card>
                    </Col>
                    <Col span={6}>
                        <Card className='card-box'>
                            <BulbOutlined className='orangeColor' />
                            <p>Design a fun coading game</p>
                        </Card>
                    </Col>
                    <Col span={6}>
                    <Card className='card-box'>
                    <CodeOutlined className='redColor' />
                    <p>Make me a personal webpage</p>
                    </Card>
                    </Col>
                    <Col span={6}>
                    <Card className='card-box'>
                    <DiffOutlined className='blueColor' />
                    <p>Study Vocabulary</p>
                    </Card>
                    </Col> */}
                <div
                  style={{
                    textAlign: "center",
                    padding: "20px",
                    width: "100%",
                  }}
                >
                  <h1
                    style={{
                      fontSize: "30px",
                      fontWeight: "600",
                      lineHeight: "24px",
                      // marginBottom: "20px",
                    }}
                  >
                    What can I help with?
                  </h1>
                  <div
                    style={{
                      marginTop: "30px",
                      width: "100%",
                      marginInline: "auto",
                    }}
                  >
                    <Form form={chatForm} onFinish={handleSubmit}>
                      <Card
                        className="chat-card"
                        style={{
                          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                          margin: "20px",
                          position: "relative",
                          minHeight: "150px",
                          borderRadius: "25px",
                        }}
                      >
                        <Form.Item name="query">
                          <TextArea
                            placeholder="Message ChatGPT"
                            bordered={false}
                            style={{
                              resize: "none",
                              minHeight: "80px",
                            }}
                          />
                        </Form.Item>
                        {/* <div
                            style={{
                              position: "absolute",
                              bottom: "12px",
                              left: "12px",
                            }}
                          >
                            <Space>
                              <Button icon={<PlusCircleOutlined />} />
                              <Button icon={<GlobalOutlined />} />
                              <Button icon={<EnvironmentOutlined />} />
                            </Space>
                          </div> */}
                        <div
                          style={{
                            position: "absolute",
                            bottom: "12px",
                            right: "12px",
                            marginTop: "5px",
                          }}
                        >
                          <Button
                            className="btn-send send-btn"
                            type="primary"
                            htmlType="submit"
                            loading={loading}
                            disabled={loading}
                          >
                            <ArrowUpOutlined />
                          </Button>
                        </div>
                      </Card>
                    </Form>
                  </div>
                </div>
              </Row>
            </div>
          </div>
        )}

        {question && (
          <div className="chatInput-box">
            <Link className="attchedment">
              <LinkOutlined />
            </Link>
            <Form form={chatForm} onFinish={handleSubmit}>
              <Form.Item name={"query"}>
                <Input placeholder="Type Message" />
              </Form.Item>
              <Button
                className="btn-send"
                style={{
                  backgroundColor: "#4C4C4C",
                  borderRadius: "20px",
                  color: "white",
                }}
                htmlType="submit"
                loading={loading}
                disabled={loading}
              >
                {!loading && <ArrowUpOutlined />}
              </Button>
            </Form>
          </div>
        )}
      </div>
    </div>
  );
}

export default Chat;
