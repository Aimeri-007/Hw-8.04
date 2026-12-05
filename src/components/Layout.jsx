import { Layout as AntLayout, Menu } from 'antd';
import { Link, Outlet, useLocation } from 'react-router-dom';

const { Header, Content, Footer } = AntLayout;

const menuItems = [
  {
    key: '/',
    label: <Link to="/">Главная</Link>,
  },
  {
    key: '/about',
    label: <Link to="/about">О нас</Link>,
  },
  {
    key: '/posts',
    label: <Link to="/posts">Посты</Link>,
  },
];

export default function Layout() {
  const location = useLocation();

  const activeKey = location.pathname.startsWith('/posts')
    ? '/posts'
    : location.pathname;

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          width: '100%',
        }}
      >
        <Link
          to="/"
          style={{
            color: '#fff',
            fontSize: '18px',
            fontWeight: 700,
            marginRight: '32px',
            whiteSpace: 'nowrap',
            textDecoration: 'none',
          }}
        >
          Мой Блог
        </Link>

        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[activeKey]}
          items={menuItems}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>

      <Content
        style={{
          padding: '32px 24px',
          maxWidth: '1000px',
          width: '100%',
          margin: '0 auto',
        }}
      >
        <Outlet />
      </Content>

      <Footer style={{ textAlign: 'center', background: '#fff' }}>
        © 2025
      </Footer>
    </AntLayout>
  );
}
