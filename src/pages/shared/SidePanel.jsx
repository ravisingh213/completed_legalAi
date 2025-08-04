/* eslint-disable */
/* eslint-disable no-console */

import React, { useState } from "react";
import "../styles/SidePanel.scss";
// import type { MenuProps } from 'antd';
import { Button, Form, Menu } from "antd";
import {
  BellOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SearchOutlined,
  SettingOutlined,
  WechatOutlined,
  WechatWorkOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";

import logoLI from "../../li-logo.png";
import ChatSearchModal from "../../components/ChatSearchModal";

function SidePanel({
  refreshChat,
  chatHistory,
  setMessages,
  setQuestion,
  setOpenPreviousChat,
  setChatId,
  setSelectedKey,
  selectedKey,
}) {
  // const [selectedKey, setSelectedKey] = useState(null);
  const [collapsed, setCollapsed] = useState(false);
  const [openSearchModal, setOpenSearchModal] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [form] = Form.useForm();
  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };
  const navigate = useNavigate();

  const transformChatHistoryToItems = (chatHistory) => {
    const today = new Date();
    const sevenDaysAgo = new Date(today - 7 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(today - 30 * 24 * 60 * 60 * 1000);

    const items = [
      {
        label: "New Chat",
        onClick: () => {
          refreshChat();
          setSelectedKey(null);
          handleCancel();
        },
        disabled: false,
      },
      { label: "Today", disabled: true },
    ];

    const todayChats = [];
    const sevenDaysChats = [];
    const thirtyDaysChats = [];

    chatHistory?.forEach((chat) => {
      const chatDate = new Date(chat.createdAt);
      const menuItem = {
        label: chat.chatMessages[0].userContent,
        key: chat._id,
        onClick: () => {
          setSelectedKey(chat._id);
          setOpenPreviousChat(true);
          setChatId(chat._id);
          setMessages(chat.chatMessages);
          setQuestion(chat.chatMessages[0].userContent);
          handleCancel();
        },
      };

      if (chatDate >= today.setHours(0, 0, 0, 0)) {
        todayChats.push(menuItem);
      } else if (chatDate >= sevenDaysAgo) {
        sevenDaysChats.push(menuItem);
      } else if (chatDate >= thirtyDaysAgo) {
        thirtyDaysChats.push(menuItem);
      }
    });

    // Add today's chats (max 5)
    items.push(...todayChats.slice(0, 5));

    // Add previous 7 days chats (max 5)
    if (sevenDaysChats.length > 0) {
      items.push({ label: "Previous 7 Days", disabled: true });
      items.push(...sevenDaysChats.slice(0, 5));
    }

    // Add previous 30 days chats (max 5)
    if (thirtyDaysChats.length > 0) {
      items.push({ label: "Previous 30 Days", disabled: true });
      items.push(...thirtyDaysChats.slice(0, 5));
    }

    return items;
  };

  const menuItems = transformChatHistoryToItems(chatHistory);

  // const handleClick = (itemId) => {
  //   // Navigate based on the itemId
  //   navigate(`/messages`);
  // };

  const showModal = () => {
    setOpenSearchModal(true);
  };

  const handleOk = () => {
    setOpenSearchModal(false);
  };

  const handleCancel = () => {
    form.resetFields();
    setSearchResults([]);
    setOpenSearchModal(false);
  };

  return (
    <div className="side-navigation">
      <ChatSearchModal
        openSearchModal={openSearchModal}
        handleOk={handleOk}
        handleCancel={handleCancel}
        collapsed={collapsed}
        // items={items}
        // handleClick={handleClick}
        form={form}
        menuItems={menuItems}
        refreshChat={refreshChat}
        setOpenPreviousChat={setOpenPreviousChat}
        setChatId={setChatId}
        setMessages={setMessages}
        setQuestion={setQuestion}
        setSearchResults={setSearchResults}
        searchResults={searchResults}
        setSelectedKey={setSelectedKey}
        selectedKey={selectedKey}
      />

      <div className="sidebar-header">
        <div className="collapsemanu" onClick={toggleCollapsed}>
          {collapsed ? (
            <MenuUnfoldOutlined className="iconStyle" />
          ) : (
            <MenuFoldOutlined className="iconStyle" />
          )}
        </div>
        {!collapsed && (
          <div className="right-icons">
            <div
              className="collapsemanu"
              onClick={() => {
                showModal();
              }}
            >
              <SearchOutlined className="iconStyle" />
            </div>
            <div
              className="collapsemanu"
              onClick={() => {
                refreshChat();
                navigate("/chat-modal");
              }}
            >
              <WechatWorkOutlined className="iconStyle" />
            </div>
          </div>
        )}
      </div>

      <div className="sidenav-container">
        <Menu
          mode="inline"
          inlineCollapsed={collapsed}
          items={menuItems}
          selectedKeys={[selectedKey]}
          // onClick={handleClick}
        />
      </div>
    </div>
  );
}

export default SidePanel;
