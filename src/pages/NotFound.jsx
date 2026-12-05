import { Button, Card, Result } from 'antd';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <Card>
      <Result
        status="404"
        title="404"
        subTitle="Извините, запрашиваемая страница не существует."
        extra={
          <Link to="/">
            <Button type="primary">На главную</Button>
          </Link>
        }
      />
    </Card>
  );
}
