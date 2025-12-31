import React from 'react';
import { Card } from 'antd';
import { useNavigate } from 'react-router-dom';

interface CustomStatisticBoxProps {
  title: string
  value: number
  icon?: React.ReactNode
  route: string
}

const CustomStatisticBox: React.FC<CustomStatisticBoxProps> = ({ title, value, icon, route }) => {
  const navigate = useNavigate()

  return (
    <Card size='small' title={
      <>
        <span style={{ marginRight: '8px' }}>{icon}</span>
        <span>{title}</span>
      </>
    } bordered={false} onClick={() => navigate(route)} style={{ cursor: 'pointer' }}>
      {value}
    </Card>
  );
};

export default CustomStatisticBox;
