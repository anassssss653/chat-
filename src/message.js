import React from 'react'
import './message.css';
import { Card, CardContent, Typography } from '@mui/material';

function Message({ name, msg }) {
  const isUser = name === msg.user;

  return (
    <div className={`message ${isUser ? 'message-user' : 'message-guest'}`}>
      <Card className={isUser ? "message-usercard" : "message-guestcard"}>
        <CardContent className="message-content">
          <Typography variant="body2" component="p" className="message-sender">
            {!isUser && <strong>{msg.user}</strong>}
          </Typography>
          <Typography variant="body1" component="p" className="message-text">
            {msg.message}
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}

export default Message;

