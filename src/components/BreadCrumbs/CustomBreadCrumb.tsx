// CustomBreadcrumbs.tsx
import React from 'react';
import { Breadcrumb } from 'antd';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface BreadcrumbItem {
  path: string;
  label: string;
}

interface CustomBreadcrumbsProps {
  items: BreadcrumbItem[];
}

const CustomBreadcrumbs: React.FC<CustomBreadcrumbsProps> = ({ items }) => {
  const [t] = useTranslation()
  return (
    <Breadcrumb separator="/" style={{
        marginBottom: '8px',
        background: 'white !important'
    }}>
      <Breadcrumb.Item>
        <Link to="/">{t('home')}</Link>
      </Breadcrumb.Item>
      {items.map((item, index) => (
        <Breadcrumb.Item key={index}>
          {index === items.length - 1 ? (
            <span>{item.label}</span>
          ) : (
            <Link to={item.path}>{item.label}</Link>
          )}
        </Breadcrumb.Item>
      ))}
    </Breadcrumb>
  );
};

export default CustomBreadcrumbs;
