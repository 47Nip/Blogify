import React from 'react';
import Navbar from '../Components/navbar';
import Blog from '../Components/writeBlog';
import Footer from '../Components/footer';
import { Toaster } from 'react-hot-toast';

function Home() {
  return (
    <>
      <Toaster />
      <Navbar />
      <Blog/>
      <Footer />
    </>
  );
}

export default Home;
