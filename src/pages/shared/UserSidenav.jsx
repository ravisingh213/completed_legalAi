/* eslint-disable */
/* eslint-disable no-console */

import React, { useState } from "react";
import "../styles/SidePanel.scss";
// import { MenuProps } from 'antd';
import { Button, Menu } from "antd";
import { ArrowLeftOutlined, LogoutOutlined } from "@ant-design/icons";
import { Link, useLocation, useNavigate } from "react-router-dom";

import logoLI from "../../li-logo.png";
import { useToken } from "../../context/TokenContext";

// type MenuItem = Required<MenuProps>['items'][number];

function UserSidenav() {
  const { decodedToken } = useToken();
  const navigate = useNavigate();
  const location = useLocation();

  // console.log("@@@@@@@@@@@", decodedToken);

  const items = decodedToken?.isAdmin
    ? [
        {
          key: "/Settings",
          label: <Link to={"/Settings"} className="side-menu">Settings</Link>,
        },
        {
          key: "/user-manager",
          label: <Link to={"/user-manager"} className="side-menu">User Manager</Link>,
        },
        {
          key: "/Document-manager",
          label: <Link to={"/Document-manager"} className="side-menu">Document Manager</Link>,
        },
      ]
    : [
        {
          key: "/Settings",
          label: <Link to={"/Settings"}>Settings</Link>,
        },
      ];

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="side-navigation">
      {/* <Link to={"/chat-modal"} className="back-btn">
        <ArrowLeftOutlined /> Back to Chat
      </Link> */}

        <div
              className="back-chat-btn"
              onClick={() => {
                navigate("/chat-modal");
              }}
            >
              <div className="icon-container">
              <ArrowLeftOutlined className="iconStyle" />
              </div>

              </div>
      <Menu mode="inline" items={items} selectedKeys={[location.pathname]} />
      <div style={{ marginTop: "60vh" }}>
        <div style={{ borderTop: "1px solid #ccc", paddingTop: "10px" }}>
          <div
            className="back-btn"
            style={{ cursor: "pointer" }}
            onClick={() => {
              logout();
            }}
          >
            <div
              className="logoutBtn"
              style={{ padding: "5px", borderRadius: "10px" }}
            >
              <LogoutOutlined /> Logout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserSidenav;
