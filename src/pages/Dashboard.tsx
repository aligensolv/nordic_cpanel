import React, { useState } from 'react';
import { Layout, Select, Row, Col, Card, Button } from 'antd';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Navbar from '../components/Navbar';
import FooterComponent from '../components/Footer';
import { WarningFilled } from '@ant-design/icons';
import { FaCarCrash, FaFilePdf, FaUsers } from 'react-icons/fa';
import CustomStatisticBox from '../components/CustomStatisticBox';

const { Content } = Layout;
const { Option } = Select;

const Dashboard: React.FC = () => {
  const [violationsFilter, setViolationsFilter] = useState<number>(0); // State for filter

  // Sample data for chart
  const data = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 300 },
    { name: 'Mar', value: 200 },
    { name: 'Apr', value: 278 },
    { name: 'May', value: 189 },
    { name: 'Jun', value: 239 },
    { name: 'Jul', value: 349 },
    { name: 'Aug', value: 123 },
    { name: 'Sep', value: 263 },
    { name: 'Oct', value: 342 },
    { name: 'Nov', value: 234 },
    { name: 'Dec', value: 453 },
  ];

  return (
    <Layout>
      <Navbar />
      <Content style={{ padding: '0 24px', marginTop: 24, marginBottom: 24 }}>
        <div className="site-layout-content">
          <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
            <Col>
              <h1>Nordic Dashboard</h1>
            </Col>
            <Col>
              <Select
                value={violationsFilter}
                onChange={(value: number) => setViolationsFilter(value)}
                style={{ width: 200 }}
              >
                <Option value={0}>Hele tiden</Option>
                <Option value={1}>I dag</Option>
                <Option value={2}>3 dager siden</Option>
                <Option value={3}>en uke siden</Option>
                <Option value={4}>en måned siden</Option>
                <Option value={5}>ett år siden</Option>
              </Select>
            </Col>
          </Row>
          <Row gutter={[16, 16]}>
            {/* Info boxes */}
            <Col span={6}>
                <CustomStatisticBox 
                    title='Total Violation' 
                    value={2200} 
                    icon={<WarningFilled />}  
                    route='/violations'
                />
            </Col>
            <Col span={6}>
                <CustomStatisticBox 
                    title='Total Pdfs' 
                    value={4000} 
                    icon={<FaFilePdf />} 
                    route='/pdfs'
                />
            </Col>
            <Col span={6}>
                <CustomStatisticBox 
                    title='Total Users' 
                    value={20} 
                    icon={<FaUsers />} 
                    route='/users'
                />
            </Col>
            <Col span={6}>
                <CustomStatisticBox 
                    title='Total Accidents' 
                    value={10} 
                    icon={<FaCarCrash />} 
                    route='/accidents'
                />
            </Col>
          </Row>
          <Row style={{ marginTop: 16 }}>
            <Col span={24}>
              <Card
                title="K.S analyse"
                extra={
                  <div>
                    <Button type="text" icon={<i className="fas fa-minus"></i>} />
                    <Button type="text" icon={<i className="fas fa-times"></i>} />
                  </div>
                }
              >
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="value" stroke="#8884d8" />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </Col>
          </Row>
        </div>
      </Content>
      <FooterComponent />
    </Layout>
  );
};

export default Dashboard;
