'use client';
import React, { useState, useEffect } from 'react';
import { Button, Card, Form, Input, Select, List, Avatar, message } from 'antd';
import {
    addMockInterviewUsingPost,
    listMockInterviewVoByPageUsingPost,
    handleMockInterviewEventUsingPost
} from '@/api/mockInterviewController';
import './index.css';
import { useSelector } from 'react-redux';
import { RootState } from '@/stores';

const MockInterviewPage: React.FC = () => {
    const loginUser = useSelector((state: RootState) => state.loginUser);

    const [form] = Form.useForm();
    const [interviews, setInterviews] = useState<any>([]);
    const [selectedInterview, setSelectedInterview] = useState<any>(null);
    const [messages, setMessages] = useState<Array<{ role: string, message: string }>>([]);
    const [userInput, setUserInput] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [interviewLoading, setInterviewLoading] = useState<boolean>(false);

    // 加载模拟面试列表
    const loadInterviews = async () => {
        try {
            setLoading(true);
            const queryRequest = {
                current: 1,
                pageSize: 10,
            };
            const res: any = await listMockInterviewVoByPageUsingPost(queryRequest);
            if (res.code === 0 && res.data) {
                const newInterviews = res.data.records || [];
                setInterviews(newInterviews);
                 
                // 如果当前有选中的面试，同步更新其状态
                if (selectedInterview) {
                    const updatedInterview = newInterviews.find(
                        (item: any) => item.id === selectedInterview.id
                    );
                    if (updatedInterview) {
                        setSelectedInterview(updatedInterview);
                    }
                }
            } else {
                message.error('加载面试列表失败');
            }
        } catch (error) {
            message.error('加载面试列表失败');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadInterviews();
    }, []);

    // 创建模拟面试
    const handleCreateInterview = async (values: any) => {
        try {
            setLoading(true);
            const res: any = await addMockInterviewUsingPost(values);
            if (res.code === 0 && res.data) {
                message.success('面试创建成功');
                form.resetFields();
                await loadInterviews();
            } else {
                message.error(res.message || '创建面试失败');
            }
        } catch (error) {
            message.error('创建面试失败');
        } finally {
            setLoading(false);
        }
    };

    // 选择面试
    const handleSelectInterview = (interview: any) => {
        console.log('interview', interview);
        setSelectedInterview(interview);

        // 解析消息历史
        if (interview.messages) {
            try {
                const parsedMessages = JSON.parse(interview.messages);
                setMessages(parsedMessages);
            } catch (error) {
                console.error('解析消息失败', error);
                setMessages([]);
            }
        } else {
            setMessages([]);
        }
    };

    // 处理面试事件（开始/结束/发送消息）
    const handleInterviewEvent = async (eventType: string, content?: string) => {
        if (!selectedInterview || !selectedInterview.id) return;

        try {
            setInterviewLoading(true);
            const res: any = await handleMockInterviewEventUsingPost({

                id: selectedInterview.id,
                event: eventType,
                message: content
            });

            if (res.code === 0 && res.data) {
                // 更新消息历史
                if (eventType === 'chat' && content) {
                    // 添加用户消息
                    const newUserMessage = { role: 'user', message: content };
                    // 添加AI回复
                    const newAIMessage = { role: 'assistant', message: res.data };
                    setMessages(prev => [...prev, newUserMessage, newAIMessage]);
                } else if (eventType === 'start') {
                    // 添加AI开场白
                    const newAIMessage = { role: 'assistant', message: res.data };
                    setMessages([newAIMessage]);
                    // 更新面试状态
                    setSelectedInterview({ ...selectedInterview, status: 1 });
                } else if (eventType === 'end') {
                    // 添加AI结束语
                    const newAIMessage = { role: 'assistant', message: res.data };
                    setMessages(prev => [...prev, newAIMessage]);
                    // 更新面试状态
                    setSelectedInterview({ ...selectedInterview, status: 2 });
                }

                // 刷新面试列表
                await loadInterviews();
            } else {
                message.error(res.message || '操作失败');
            }
        } catch (error) {
            message.error('操作失败');
        } finally {
            setInterviewLoading(false);
            if (eventType === 'chat') setUserInput('');
        }
    };

    // 判断面试是否已结束
    const isInterviewEnded = selectedInterview?.status === 2;
    // 判断面试是否已开始
    const isInterviewStarted = selectedInterview?.status === 1;

    return (
        <div className="mock-interview-container">
            <div className="left-panel">
                <Card title="创建AI面试" className="form-card">
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={handleCreateInterview}
                    >
                        <Form.Item
                            name="jobPosition"
                            label="面试岗位"
                            rules={[{ required: true, message: '请输入面试岗位' }]}
                        >
                            <Input placeholder="例如：前端开发工程师" />
                        </Form.Item>

                        <Form.Item
                            name="workExperience"
                            label="工作年限"
                            rules={[{ required: true, message: '请选择工作年限' }]}
                        >
                            <Select placeholder="请选择工作年限">
                                <Select.Option value="0-1年">0-1年</Select.Option>
                                <Select.Option value="1-3年">1-3年</Select.Option>
                                <Select.Option value="3-5年">3-5年</Select.Option>
                                <Select.Option value="5年以上">5年以上</Select.Option>
                            </Select>
                        </Form.Item>

                        <Form.Item
                            name="difficulty"
                            label="面试难度"
                            rules={[{ required: true, message: '请选择面试难度' }]}
                        >
                            <Select placeholder="请选择面试难度">
                                <Select.Option value="初级">初级</Select.Option>
                                <Select.Option value="中级">中级</Select.Option>
                                <Select.Option value="高级">高级</Select.Option>
                            </Select>
                        </Form.Item>

                        <Form.Item>
                            <Button
                                type="primary"
                                htmlType="submit"
                                loading={loading}
                                className="create-button"
                            >
                                创建AI面试
                            </Button>
                        </Form.Item>
                    </Form>
                </Card>

                <Card title="我的模拟面试" className="list-card">
                    <List
                        loading={loading}
                        dataSource={interviews}
                        renderItem={(interview: any) => (
                            <List.Item
                                className={`interview-item ${selectedInterview?.id === interview.id ? 'selected' : ''}`}
                                onClick={() => handleSelectInterview(interview)}
                            >
                                <div className="interview-info">
                                    <div className="position">{interview.jobPosition}</div>
                                    <div className="meta">
                                        <span>{interview.workExperience}</span>
                                        <span className="difficulty">{interview.difficulty}</span>
                                        <span className={`status ${interview.status === 2 ? 'ended' : interview.status === 1 ? 'ongoing' : 'pending'}`}>
                                            {interview.status === 0 ? '未开始' : interview.status === 1 ? '进行中' : '已结束'}
                                        </span>
                                    </div>
                                </div>
                            </List.Item>
                        )}
                    />
                </Card>
            </div>

            <div className="right-panel">
                <Card
                    title={selectedInterview ? `${selectedInterview.jobPosition} · ${selectedInterview.difficulty}` : 'AI模拟面试'}
                    className="chat-card"
                >
                    {selectedInterview ? (
                        <>
                            <div className="chat-container">
                                <div className="chat-messages">
                                    {messages
                                        .filter(msg => msg.role !== 'system')  // 过滤掉 system 消息
                                        .map((msg: any, index) => (
                                            <div
                                                key={index}
                                                className={`message ${msg.role === 'assistant' ? 'ai-message' : 'user-message'}`}
                                            >
                                                <Avatar
                                                    className="avatar"
                                                    src={msg.role === 'assistant' ? '/ai-avatar.png' : loginUser.userAvatar}
                                                />
                                                <div className="message-content">
                                                    <div className="sender">{msg.role === 'assistant' ? 'AI面试官' : '我'}</div>
                                                    <div className="text">{msg.message}</div>
                                                </div>
                                            </div>
                                        ))
                                    }
                                </div>

                                <div className="chat-controls">
                                    <Button
                                        type="primary"
                                        onClick={() => handleInterviewEvent('start')}
                                        disabled={isInterviewStarted || isInterviewEnded || interviewLoading}
                                        className="action-button"
                                    >
                                        开始面试
                                    </Button>
                                    <Button
                                        danger
                                        onClick={() => handleInterviewEvent('end')}
                                        disabled={!isInterviewStarted || isInterviewEnded || interviewLoading}
                                        className="action-button"
                                    >
                                        结束面试
                                    </Button>
                                </div>

                                <div className="input-area">
                                    <Input.TextArea
                                        rows={3}
                                        value={userInput}
                                        onChange={(e) => setUserInput(e.target.value)}
                                        disabled={!isInterviewStarted || isInterviewEnded || interviewLoading}
                                        placeholder="输入你的回答..."
                                        className="message-input"
                                    />
                                    <Button
                                        type="primary"
                                        onClick={() => handleInterviewEvent('chat', userInput)}
                                        disabled={!userInput || !isInterviewStarted || isInterviewEnded || interviewLoading}
                                        className="send-button"
                                    >
                                        发送
                                    </Button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="empty-state">
                            <div className="empty-content">
                                <img src="/interview.svg" alt="Interview" className="empty-image" />
                                <p>请从左侧选择或创建一个模拟面试</p>
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
};

export default MockInterviewPage;