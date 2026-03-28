import { useState, useEffect } from 'react'
import './App.css'
import { InputCmp } from './components/input';
import { CounterCmp } from './components/counter';
import { FetchAPI } from './components/fetchApi';
import { TodoCmp } from './components/todo';
import { EventDeligationCmp } from './components/eventDeligation';
import { HocCmp } from './components/hoc';
import { ContentCmp } from './components/content';

function App() {

  const EnhancedContent = HocCmp(ContentCmp);

  return (
    <>
      <InputCmp />
      <CounterCmp />
      <FetchAPI />
      <TodoCmp />
      <EventDeligationCmp />
      <EnhancedContent />
    </>
  )
}

export default App
