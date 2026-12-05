import { Button, Card, Space, Typography } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

const { Title, Paragraph } = Typography;

export default function Home() {
  return (
    <Card style={{ textAlign: 'center', padding: '40px 20px' }}>
      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        <Title level={1} style={{ marginBottom: 0 }}>
          Добро пожаловать в Блог!
        </Title>
        <Paragraph
          type="secondary"
          style={{ fontSize: '16px', maxWidth: '600px', margin: '0 auto' }}
        >
          Это учебное SPA-приложение на React. Здесь вы можете читать статьи,
          переходить между страницами без перезагрузки браузера и знакомиться с
          материалами из внешнего API.
        </Paragraph>
        <div style={{ marginTop: '12px' }}>
          <Link to="/posts">
            <Button type="primary" size="large" icon={<ArrowRightOutlined />}>
              Перейти к постам
            </Button>
          </Link>
        </div>
      </Space>
    </Card>
  );
}
