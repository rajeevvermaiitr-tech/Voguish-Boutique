import React from 'react';
import Head from 'next/head';
import { Footer, Navbar } from '../components';
import { useRouter } from 'next/router';

const Layout = ({ children }) => {
  const router = useRouter();
  const isPdfViewer = router.pathname.includes('/pdf-viewer');

  return (
    <>
      <Head>
        <title>Voguish Boutique</title>
      </Head>

      <div
        className="layout"
        style={{
          backgroundColor: 'lightgoldenrodyellow',
          minHeight: '100vh',
          color: 'maroon',
          fontFamily: "'Roboto', sans-serif",
          paddingBottom: isPdfViewer ? 0 : '64px', // 👈 space for fixed footer
        }}
      >
        <header>{/* <Navbar /> */}</header>

        <main className="main-container">
          {children}
        </main>
      </div>

      {/* ✅ Footer OUTSIDE layout container */}
      {!isPdfViewer && <Footer />}
    </>
  );
};
export default Layout;
