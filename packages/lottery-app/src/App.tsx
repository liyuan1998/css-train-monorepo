import React, { useState } from 'react'
import './App.css'
import { Prize, LotteryModalProps } from './types/lottery'

// 页面头部组件
const Header: React.FC = () => {
  return (
    <header className="header">
      <h1>抽奖系统</h1>
    </header>
  )
}

// 左侧栏组件
const LeftSection: React.FC = () => {
  return (
    <div className="left-section">
      <h2>左侧栏</h2>
    </div>
  )
}

// 右侧栏组件
const RightSection: React.FC = () => {
  return (
    <div className="right-section">
      <h2>右侧栏</h2>
    </div>
  )
}

// 抽奖结果弹窗组件
const LotteryModal: React.FC<LotteryModalProps> = ({ prize, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>恭喜您！</h2>
        <p>您抽中了：{prize}</p>
        <button className="lottery-button" onClick={onClose}>确定</button>
      </div>
    </div>
  )
}

// 主容器组件
const Container: React.FC = () => {
  const [showModal, setShowModal] = useState<boolean>(false)
  const [prize, setPrize] = useState<string>('')

  // 奖品配置
  const prizes: Prize[] = [
    { name: '平板', weight: 5 },
    { name: '手机', weight: 10 },
    { name: '电脑', weight: 5 }
  ]

  // 抽奖逻辑
  const drawPrize = (): void => {
    const totalWeight = prizes.reduce((sum, prize) => sum + prize.weight, 0)
    let random = Math.random() * totalWeight
    
    for (const prize of prizes) {
      if (random < prize.weight) {
        setPrize(prize.name)
        setShowModal(true)
        return
      }
      random -= prize.weight
    }
  }

  return (
    <div className="container">
      <div className="lottery-container">
        <h2>抽奖活动</h2>
        <ul className="prize-list">
          {prizes.map((prize, index) => (
            <li key={index} className="prize-item">
              <span className="prize-name">{prize.name}</span>
              <span className="prize-weight">中奖概率: {(prize.weight / 20 * 100).toFixed(1)}%</span>
            </li>
          ))}
        </ul>
        <button className="lottery-button" onClick={drawPrize}>
          点击抽奖
        </button>
      </div>
      {showModal && (
        <LotteryModal 
          prize={prize} 
          onClose={() => setShowModal(false)} 
        />
      )}
    </div>
  )
}

// 页脚组件
const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <h2>页脚</h2>
    </footer>
  )
}

// 主应用组件
const App: React.FC = () => {
  return (
    <div className="app">
      <Header />
      <div className="main-section">
        <LeftSection />
        <Container />
        <RightSection />
      </div>
      <Footer />
    </div>
  )
}

export default App