import { Button, Card, Col, Form, Input, InputNumber, Row, Select, Space, Typography, Alert } from 'antd';
import { ExportOutlined, SwapOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph, Text } = Typography;

export default function RelayPage() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 24 }}>
      <Space direction="vertical" size={16} style={{ width: '100%' }}>
        <Card>
          <Title level={3} style={{ marginTop: 0 }}>小白中转向导</Title>
          <Paragraph>
            这里把 3x-ui 原本的 <Text strong>出站 Outbounds</Text> 和 <Text strong>路由 Routing</Text> 包装成更好理解的中转入口。
          </Paragraph>
          <Alert
            type="info"
            showIcon
            message="当前版本先提供中转配置向导雏形"
            description="下一步会接入后端 API：填写目标节点信息后，自动创建出站和路由规则。"
          />
        </Card>

        <Card title="中转配置表单">
          <Form layout="vertical">
            <Row gutter={16}>
              <Col xs={24} md={12}>
                <Form.Item label="中转名称">
                  <Input placeholder="例如：美国住宅中转" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="目标协议">
                  <Select
                    defaultValue="vless"
                    options={[
                      { value: 'vless', label: 'VLESS' },
                      { value: 'vmess', label: 'VMess' },
                      { value: 'trojan', label: 'Trojan' },
                      { value: 'socks', label: 'SOCKS' },
                      { value: 'http', label: 'HTTP' },
                    ]}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="目标服务器 IP / 域名">
                  <Input placeholder="例如：1.2.3.4 或 example.com" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="目标端口">
                  <InputNumber min={1} max={65535} style={{ width: '100%' }} placeholder="443" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="UUID / 用户名">
                  <Input placeholder="协议需要时填写" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="密码 / Flow">
                  <Input placeholder="协议需要时填写" />
                </Form.Item>
              </Col>
            </Row>
            <Space wrap>
              <Button type="primary" disabled>一键生成中转（开发中）</Button>
              <Button icon={<ExportOutlined />} onClick={() => navigate('/outbound')}>打开中转出站</Button>
              <Button icon={<SwapOutlined />} onClick={() => navigate('/routing')}>打开中转路由</Button>
            </Space>
          </Form>
        </Card>
      </Space>
    </div>
  );
}
