import React from 'react';
import Sidebar from './Sidebar';

interface Props {
  canvas: React.ReactNode;
  rightPanel: React.ReactNode;
}

export default function Layout({ canvas, rightPanel }: Props) {
  return (
    <div className="app">
      <Sidebar />
      {canvas}
      <div className="right-panel">{rightPanel}</div>
    </div>
  );
}
