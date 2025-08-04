import React, { useCallback, useState } from "react";
import { Button, Form, Input, Menu, Modal } from "antd";
import apiConfig from "../utils/apiConfig";
import debounce from "lodash/debounce";
import { useToken } from "../context/TokenContext";

function ChatSearchModal({
  openSearchModal,
  handleOk,
  handleCancel,
  collapsed,
  handleClick,
  form,
  menuItems,
  refreshChat,
  setOpenPreviousChat,
  setChatId,
  setMessages,
  setQuestion,
  setSearchResults,
  searchResults,
  setSelectedKey,
  selectedKey,
}) {
  const { decodedToken } = useToken();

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
          setSearchResults([]);
          handleCancel();
        },
        disabled: false,
      },
      // { label: "Today", disabled: true },
    ];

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
          setSearchResults([]);
          handleCancel();
        },
      };

      if (chatDate >= today.setHours(0, 0, 0, 0)) {
        // Today's chats
        items.push(menuItem);
      } else if (chatDate >= sevenDaysAgo) {
        // Ensure "Previous 7 Days" header exists
        // if (!items.find((item) => item.label === "Previous 7 Days")) {
        //   items.push({ label: "Previous 7 Days", disabled: true });
        // }
        items.push(menuItem);
      } else if (chatDate >= thirtyDaysAgo) {
        // Ensure "Previous 30 Days" header exists
        // if (!items.find((item) => item.label === "Previous 30 Days")) {
        //   items.push({ label: "Previous 30 Days", disabled: true });
        // }
        items.push(menuItem);
      }
    });

    return items;
  };

  const searchChats = useCallback(
    async (searchTerm) => {
      if (!decodedToken) return;

      const searchBody = {
        searchText: searchTerm,
        userId: decodedToken.id,
      };

      try {
        const response = await apiConfig.post(`/chat/searchChats`, searchBody);
        console.log("Search results:", response);
        setSearchResults(transformChatHistoryToItems(response?.data?.data)); // Assuming the response contains the search results
      } catch (error) {
        console.log("Error fetching search results:", error);
      }
    },
    [decodedToken]
  );

  const debouncedSearch = useCallback(
    debounce((value) => {
      if (value) {
        searchChats(value);
      } else {
        setSearchResults([]);
      }
    }, 500),
    [searchChats]
  );

  const handleSearchChange = (e) => {
    const { value } = e.target;
    debouncedSearch(value);
  };

  console.log("searchResults", searchResults);

  return (
    <>
      <Modal
        title={
          <Form
            form={form}
            layout="vertical"
            autoComplete="off"
            className="search-chat-form"
          >
            <Form.Item name="searchChat">
              <Input
                placeholder="Search Chat"
                className="search-chat-input"
                onChange={handleSearchChange}
              />
            </Form.Item>
          </Form>
        }
        open={openSearchModal}
        // onOk={handleOk}
        onCancel={handleCancel}
        width={800}
        footer={null}
      >
        <div className="search-chat-content">
          <Menu
            mode="inline"
            inlineCollapsed={collapsed}
            items={searchResults.length ? searchResults : menuItems}
            selectedKeys={selectedKey}
            // onClick={handleClick}
          />
        </div>
      </Modal>
    </>
  );
}

export default ChatSearchModal;
