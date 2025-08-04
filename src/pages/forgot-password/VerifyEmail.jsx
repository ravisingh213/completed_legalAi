/* eslint-disable */
/* eslint-disable no-console */

import React from "react";
import "../styles/Login.scss";
import { Flex, Input, Button, Form, Row, Col, InputNumber } from "antd";
import { KeyOutlined, MailOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import apiConfig from "../../utils/apiConfig";
import { useMessageContext } from "../../context/useMessageContext";

function VerifyEmail() {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const messageApi = useMessageContext();
  const [loading, setLoading] = React.useState(false);

  const onFinish = async (values) => {
    console.log("Form values:", values);
    setLoading(true);
    values.email = localStorage.getItem("email");
    try {
      const response = await apiConfig.post("/auth/verify-otp", values);
      console.log("Response:", response?.data);
      messageApi.open({
        type: "success",
        content: "OTP Verify successfully!",
      });
      navigate("/reset-password");
    } catch (error) {
      console.error("Error:", error);
      messageApi.open({
        type: "error",
        content: error?.response?.data?.message,
      });
    } finally {
      form.resetFields();
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Row className="login-con">
        <Col md={12} xs={24} className="login-left-container">
          <div className="login-leftLection">
            <h1>Legal AI</h1>
            <h4>We Intelligent Legal Agent</h4>
          </div>
        </Col>
        <Col md={12} xs={24} className="login-right-container">
          <div className="login-box">
            <h2>Verify Email</h2>
            <p>Enter 6 digit OTP sent to your email</p>
            <Form
              name="basic"
              autoComplete="off"
              form={form}
              onFinish={onFinish}
            >
              <Form.Item
                name="otp"
                rules={[{ required: true, message: "OTP is required" }]}
              >
                <InputNumber className="input-number"  placeholder="OTP" prefix={<KeyOutlined className="icon-size" />}/>
              </Form.Item>

              <Button type="primary" block htmlType="submit" loading={loading}>
                Verify OTP
              </Button>
              <Link className="ant-btn ant-btn-variant-link" to={"/"} block>
                Back to Login
              </Link>
            </Form>
          </div>
        </Col>
      </Row>
    </div>
  );
}

export default VerifyEmail;
