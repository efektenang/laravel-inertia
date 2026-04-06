import { Head, router, usePage } from '@inertiajs/react';
import { Card, Col, Pagination, Row, Spin, Alert } from 'antd';
import React, { useEffect, useState } from 'react'

export default function Index(): React.JSX.Element {
  const { title } = usePage().props;
  const { url } = usePage();
  const [posts, setPosts] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    setError(null);

    try {
      // const origin = window.location.origin;
      const origin = 'https://ce7d-36-88-21-18.ngrok-free.app';
      const queryStartIndex = url.indexOf('?');
      const searchString = queryStartIndex !== -1 ? url.substring(queryStartIndex) : '';
      const searchParams = new URLSearchParams(searchString);

      // Constructing full URL for PHPNative environment stability
      const apiUrl = `${origin}/api/posts?${searchParams.toString()}`;

      fetch(apiUrl, {
        headers: {
          'Accept': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          'ngrok-skip-browser-warning': 'true'
        }
      })
        .then(async res => {
          if (!res.ok) {
            const text = await res.text();
            throw new Error(`HTTP ${res.status}: ${text.substring(0, 50)}`);
          }
          return res.json();
        })
        .then(data => {
          if (data && (data.data || Array.isArray(data))) {
            setPosts(data);
          } else {
            throw new Error("Data structure invalid: missing .data property");
          }
        })
        .catch(err => {
          setError(err.toString());
        })
        .finally(() => {
          setLoading(false);
        });
    } catch (e: any) {
      setError("Gagal inisialisasi: " + e.message);
      setLoading(false);
    }
  }, [url]);

  const handlePageChange = (page: number) => {
    router.get(window.location.pathname, {
      page,
      per_page: posts?.per_page || 5,
    }, { preserveState: true, preserveScroll: true });
  };

  if (error) {
    return (
      <div style={{ padding: '24px' }}>
        <Alert
          message="Gagal Memuat Data (PHPNative Debug)"
          description={
            <div style={{ fontSize: '12px' }}>
              <p>Periksa koneksi backend atau ganti URL jika perlu.</p>
              <pre style={{ background: '#eee', padding: '10px', borderRadius: '4px' }}>{error}</pre>
              <p style={{ marginTop: '10px' }}><i>Gunakan chrome://inspect di browser komputer Anda untuk melihat log console.</i></p>
            </div>
          }
          type="error"
          showIcon
        />
      </div>
    );
  }

  if (loading || !posts) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spin size="large" />
        <div style={{ marginTop: '16px' }}>Load data...</div>
      </div>
    );
  }

  return (
    <div style={{ padding: '16px' }}>
      <Head title={title as string} />
      <Row gutter={[16, 16]}>
        {(posts.data || []).map((post: any) => (
          <Col span={24} key={post.id}>
            <Card title={post.title} style={{ borderRadius: '12px' }} size="small">
              <p>{post.body}</p>
            </Card>
          </Col>
        ))}
      </Row>
      <Row style={{ marginTop: '20px', display: 'flex', justifyContent: 'center' }}>
        <Pagination
          current={posts.current_page}
          pageSize={posts.per_page}
          total={posts.total}
          onChange={handlePageChange}
          showSizeChanger={false}
          size="small"
        />
      </Row>
    </div>
  )
}