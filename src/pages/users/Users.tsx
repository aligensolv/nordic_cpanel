import React from 'react';
import { Layout, Breadcrumb, Button, Table, Modal } from 'antd';
import { CarFilled, EditOutlined, DeleteOutlined, LinkOutlined } from '@ant-design/icons';
import Navbar from '../../components/Navbar';
import FooterComponent from '../../components/Footer';

const { Content } = Layout;

const Users = () => {
  const users = []; // Assuming users data is fetched or provided

  const deleteUser = (userId) => {
    // Logic to delete user
  };

  const deleteAllUsers = () => {
    // Logic to delete all users
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'PN-ID',
      dataIndex: 'pnid',
      key: 'pnid',
    },
    {
      title: 'Created At',
      dataIndex: 'created_at',
      key: 'created_at',
    },
    {
      title: 'K.S',
      dataIndex: 'ks',
      key: 'ks',
      render: (_, record) => (
        <a href={`/users/${record.pnid}/violations`}>
          <LinkOutlined />
          View K.S
        </a>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <div style={{ display: 'flex' }}>
          <Button type="primary" size="small" style={{ marginRight: 8 }} icon={<EditOutlined />}>
            Edit
          </Button>
          <Button
            type="danger"
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => Modal.confirm({
              title: 'Confirm Deletion',
              content: 'Are you sure you want to delete this user?',
              onOk: () => deleteUser(record._id),
            })}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Layout className="layout" style={{ minHeight: '100vh' }}>
      <Navbar />
      <Content style={{ padding: '0 16px', marginTop: 24 }}>
        <Breadcrumb style={{ margin: '16px 0' }}>
          <Breadcrumb.Item><a href="/">Home</a></Breadcrumb.Item>
          <Breadcrumb.Item>Users</Breadcrumb.Item>
        </Breadcrumb>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <h1 style={{ marginBottom: 0 }}>Users</h1>
          </div>
          <div>
            <Button type="primary" size="small" style={{ marginRight: 8 }} icon={<CarFilled />} href="/users/create">
              Add User
            </Button>
            <Button
              type="danger"
              size="small"
              onClick={() => Modal.confirm({
                title: 'Confirm Deletion',
                content: 'Are you sure you want to delete all users?',
                onOk: deleteAllUsers,
              })}
            >
              Delete All Users
            </Button>
          </div>
        </div>
        <div>
          <div>
            <div>
              <Table dataSource={users} columns={columns} pagination={false} />
            </div>
          </div>
        </div>
        <Modal
          title="Confirm Delete All Users"
          visible={false} // Set to true to show modal
          onOk={deleteAllUsers}
          okText="Delete"
          cancelText="Cancel"
        >
          Are you sure you want to delete all users?
        </Modal>
      </Content>
      <FooterComponent />
    </Layout>
  );
};

export default Users;
