import { Card, Descriptions, Typography } from 'antd';

const { Title, Paragraph } = Typography;

export default function About() {
  return (
    <Card>
      <Title level={2}>О проекте</Title>
      <Paragraph style={{ fontSize: '16px' }}>
        Приложение «Блог» разработано в формате Single Page Application (SPA).
        Навигация реализована на стороне клиента без перезагрузки страниц, а
        данные о публикациях загружаются асинхронно.
      </Paragraph>

      <Descriptions
        title="Используемые технологии"
        bordered
        column={1}
        style={{ marginTop: '24px' }}
      >
        <Descriptions.Item label="Фреймворк">React (Vite)</Descriptions.Item>
        <Descriptions.Item label="Маршрутизация">
          React Router DOM (BrowserRouter, Outlet, Link, useParams)
        </Descriptions.Item>
        <Descriptions.Item label="UI-библиотека">Ant Design</Descriptions.Item>
        <Descriptions.Item label="Источник данных">
          DummyJSON REST API
        </Descriptions.Item>
      </Descriptions>
    </Card>
  );
}
