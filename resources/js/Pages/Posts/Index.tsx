import { Head, router, usePage } from '@inertiajs/react';
import { Card, Col, Pagination, Row } from 'antd';
import React from 'react'

interface IPostsIndex {
  posts: any;
}

export default function Index(props: IPostsIndex): React.JSX.Element {
  const { title } = usePage().props;

  const handlePageChange = (page: number) => {
    router.get(window.location.pathname, {
      page,
      per_page: props.posts.per_page,
    }, { preserveState: true, preserveScroll: true });
  };

  return (
    <>
      <Head title={title as string} />
      <Row gutter={16}>
        {props.posts.data.map((post: any) => (
          <Col span={8} key={post.id} className='mb-4'>
            <Card title={post.title} style={{ borderRadius: '8px' }}>
              <p>{post.body}</p>
            </Card>
          </Col>
        ))}
      </Row>
      <Row>
        <Pagination
          current={props.posts.current_page}
          pageSize={props.posts.per_page}
          total={props.posts.total}
          onChange={handlePageChange}
          showSizeChanger={false}
        />
      </Row>
    </>
  )
}