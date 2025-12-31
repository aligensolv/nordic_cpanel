// Navbar.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout, Menu } from "antd";
import { FiMenu } from "react-icons/fi";
import { DashboardFilled, HomeFilled, SettingFilled, CarFilled, TeamOutlined, BankOutlined, FileTextOutlined } from '@ant-design/icons';
import { AiFillWarning } from "react-icons/ai";
import './navbarStyle.css';
import { CustomDrawer } from "./CustomDrawer";
import { useTranslation } from 'react-i18next'; // Import useTranslation hook

const { Header } = Layout;

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [t] = useTranslation(); // Initialize useTranslation hook

  return (
    <Header>
      <Menu theme="dark" mode="horizontal" defaultSelectedKeys={["1"]}>
        <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          <FiMenu onClick={() => { setShowMenu(true); }} style={{ color: "orange", fontSize: 25, cursor: 'pointer' }} />
        </div>
        <Menu.Item key="1" icon={<HomeFilled />}>
          <Link to="/">{t('home')}</Link>
        </Menu.Item>
        <Menu.Item key="2" icon={<DashboardFilled />}>
          <Link to="/dashboard">{t('dashboard')}</Link>
        </Menu.Item>
        <Menu.Item key="3" icon={<AiFillWarning />}>
          <Link to="/violations">{t('violations')}</Link>
        </Menu.Item>

        <Menu.Item key="6" icon={<BankOutlined />}>
          <Link to="/places">{t('locations')}</Link>
        </Menu.Item>
        <Menu.Item key="7" icon={<CarFilled />}>
          <Link to="/cars">{t('cars')}</Link>
        </Menu.Item>
        <Menu.Item key="8" icon={<TeamOutlined />}>
          <Link to="/users">{t('users')}</Link>
        </Menu.Item>
        <Menu.Item key="4" icon={<SettingFilled />}>
          <Link to="/settings">{t('settings')}</Link>
        </Menu.Item>
      </Menu>

      <CustomDrawer showMenu={showMenu} setShowMenu={setShowMenu} />
    </Header>
  );
};

export default Navbar;
