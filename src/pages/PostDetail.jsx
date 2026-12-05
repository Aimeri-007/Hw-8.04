import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Card, Result, Space, Tag, Typography } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import Loader from '../components/Loader';

const { Title, Paragraph, Text } = Typography;

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPost() {
      try {
        setLoading(true);
        setNotFound(false);

        const response = await fetch(`https://dummyjson.com/posts/${id}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          setNotFound(true);
          setPost(null);
          return;
        }

        const data = await response.json();
        if (!data || !data.id) {
          setNotFound(true);
          setPost(null);
        } else {
          setPost(data);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setNotFound(true);
          setPost(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPost();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <Loader text="Загрузка поста..." />;
  }

  if (notFound || !post) {
    return (
      <Card>
        <Result
          status="404"
          title="Пост не найден"
          subTitle={`Публикация с идентификатором "${id}" не существует.`}
          extra={
            <Link to="/posts">
              <Button type="primary">Вернуться к списку постов</Button>
            </Link>
          }
        />
      </Card>
    );
  }

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Link to="/posts">
        <Button icon={<ArrowLeftOutlined />}>Назад к постам</Button>
      </Link>

      <Card>
        <Title level={2}>{post.title}</Title>

        {post.tags && (
          <Space size={[0, 8]} wrap style={{ marginBottom: '20px' }}>
            {post.tags.map((tag) => (
              <Tag key={tag} color="blue">
                #{tag}
              </Tag>
            ))}
          </Space>
        )}

        <Paragraph style={{ fontSize: '16px', lineHeight: 1.8 }}>
          {post.body}
        </Paragraph>

        {post.views !== undefined && (
          <Text type="secondary">Просмотров: {post.views}</Text>
        )}
      </Card>
    </Space>
  );
}
