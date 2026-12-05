import { Spin, Typography } from 'antd';

const { Text } = Typography;

export default function Loader({ text = 'Загрузка...' }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '300px',
        gap: '16px',
      }}
    >
      <Spin size="large" />
      <Text type="secondary">{text}</Text>
    </div>
  );
}
