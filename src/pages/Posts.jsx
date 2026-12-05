import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Button, Card, Col, Row, Space, Tag, Typography } from 'antd';
import Loader from '../components/Loader';

const { Title, Paragraph } = Typography;

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('https://dummyjson.com/posts?limit=5', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Не удалось загрузить список постов');
        }

        const data = await response.json();
        setPosts(data.posts || []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPosts();

    return () => controller.abort();
  }, []);

  if (loading) {
    return <Loader text="Загрузка постов..." />;
  }

  if (error) {
    return (
      <Alert
        message="Ошибка загрузки"
        description={error}
        type="error"
        showIcon
      />
    );
  }

  return (
    <div>
      <Title level={2} style={{ marginBottom: '24px' }}>
        Список постов
      </Title>

      <Row gutter={[16, 16]}>
        {posts.map((post) => (
          <Col xs={24} key={post.id}>
            <Card
              hoverable
              title={
                <Link to={`/posts/${post.id}`} style={{ color: 'inherit' }}>
                  {post.title}
                </Link>
              }
              extra={
                <Link to={`/posts/${post.id}`}>
                  <Button type="link" style={{ padding: 0 }}>
                    Читать полностью
                  </Button>
                </Link>
              }
            >
              <Paragraph ellipsis={{ rows: 2 }}>{post.body}</Paragraph>

              {post.tags && (
                <Space size={[0, 8]} wrap>
                  {post.tags.map((tag) => (
                    <Tag key={tag} color="blue">
                      #{tag}
                    </Tag>
                  ))}
                </Space>
              )}
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
