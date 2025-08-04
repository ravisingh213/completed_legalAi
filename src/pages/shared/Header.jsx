/* eslint-disable */
/* eslint-disable no-console */

import { useState } from "react";
import "../styles/Header.scss";

import {
  MenuOutlined,
  UserOutlined,
  CloseOutlined,
  WechatWorkOutlined,
  LoginOutlined,
} from "@ant-design/icons";
//import type { MenuProps } from 'antd';
import { Button, Dropdown, Space } from "antd";
import { useLocation, useNavigate } from "react-router-dom";

// const items: MenuProps['items'] = [
//     {
//         key: '1',
//         label: (
//             <a target="_blank" rel="noopener noreferrer" href="#">
//                 My Profile
//             </a>
//         ),
//         icon: <UserOutlined />,
//     },
//     {
//         key: '2',
//         label: (
//             <a target="_blank" rel="noopener noreferrer" href="#">
//                 Settings
//             </a>
//         ),
//         icon: <SmileOutlined />,
//     },
// ];

function Header() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="top-header">
      <header>
        <div className="LogoName">Legal AI</div>

        {location?.pathname !== "/chat" ? (
          <div className="profile-manu">
            <a href="/Settings" className="userprofile">
              <UserOutlined />
            </a>
          </div>
        ) : (
          <div
            style={{
              marginLeft: "auto",
            }}
          >
            <Button
              className="collapsemanu"
              icon={<WechatWorkOutlined />}
              onClick={() => {
                window.location.reload();
              }}
            />
            <Button
              className="collapsemanu"
              style={{
                marginLeft: "20px",
              }}

              icon={<LoginOutlined />}
              onClick={() => {
                navigate("/");
              }}
            />
          </div>
        )}
      </header>
    </div>
  );
}

export default Header;
