import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Message {
  id: number;
  content: string;
  sender: 'me' | 'them';
  timestamp: Date;
}

@Component({
  selector: 'app-chat-box',
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-box.html',
  styleUrl: './chat-box.css',
})
export class ChatBox {
  // 联系人信息
  contactName = '张三';
  contactStatus = '在线';

  // 消息列表
  messages: Message[] = [
    { id: 1, content: '你好！', sender: 'them', timestamp: new Date(Date.now() - 300000) },
    { id: 2, content: '你好，有什么可以帮助你的吗？', sender: 'me', timestamp: new Date(Date.now() - 240000) },
    { id: 3, content: '我想了解一下你们的产品', sender: 'them', timestamp: new Date(Date.now() - 180000) },
    { id: 4, content: '好的，我们的产品主要有...', sender: 'me', timestamp: new Date(Date.now() - 120000) }
  ];

  // 新消息输入
  newMessage = '';

  // 发送消息的方法
  sendMessage(): void {
    if (this.newMessage.trim()) {
      const message: Message = {
        id: this.messages.length + 1,
        content: this.newMessage,
        sender: 'me',
        timestamp: new Date()
      };
      
      this.messages.push(message);
      this.newMessage = '';
      
      // 滚动到底部
      setTimeout(() => {
        const container = document.querySelector('.messages-container');
        if (container) {
          container.scrollTop = container.scrollHeight;
        }
      }, 0);
      
      // 模拟回复
      setTimeout(() => {
        this.simulateReply();
      }, 1000);
    }
  }

  // 模拟回复消息
  simulateReply(): void {
    const replies = [
      '好的，我明白了。',
      '谢谢你的信息！',
      '这个功能很实用。',
      '我会考虑你的建议。',
      '需要我提供更多帮助吗？'
    ];
    
    const randomReply = replies[Math.floor(Math.random() * replies.length)];
    
    const reply: Message = {
      id: this.messages.length + 1,
      content: randomReply,
      sender: 'them',
      timestamp: new Date()
    };
    
    this.messages.push(reply);
    
    // 滚动到底部
    setTimeout(() => {
      const container = document.querySelector('.messages-container');
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    }, 0);
  }

  // 格式化时间显示
  formatTime(date: Date): string {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
}