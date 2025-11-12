import React, { useEffect, useState } from "react";
import * as signalR from '@microsoft/signalr';
import { sendMessage } from "../services/notification.service";
import '../style.scss';

const NotificationComponentlk = () => {
  const [connection, setConnection] = useState(null);
  const [notification, setNotification] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const randomNames = ['Pera', 'Djura', 'Marko', 'Djole'];
  const [selectedName, setSelectedName] = useState(null)

  const handleSend = async () => {
    try {
      setLoading(true);
      if (message == '') {
        alert('Error: Poruka je prazna!')
      }
      const response = await sendMessage(selectedName ,message);
      setMessage('');
    }
    catch (error) {
      setError('Error: ', error);
    }
    finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const newConnection = new signalR.HubConnectionBuilder()
      .withUrl("http://localhost:5223/notificationHub")
      .withAutomaticReconnect()
      .build();

    setConnection(newConnection);
  }, []);

  useEffect(() => {
    if (connection) {
      connection.start()
        .then(() => {
          connection.invoke("GetConnectionId").then(id => {
            setSelectedName(randomNames[Math.floor(Math.random() * randomNames.length)])
            console.log("Connection ID:", id)});
          console.log('Connected!');
          connection.on('ReceiveNotification', message => {
            console.log('Received notification:', message);
            setNotification(notification => [...notification, message]);
          });
        })
        .catch(e => console.log('Connection failed: ', e));
    }
  }, [connection]);

  if (loading) return <div id="loadingSpinner" className="spinner"></div>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  return (
    <div id="notify-container">
      <div id="log-container">
        <ul>
          {notification.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      </div>
      <div id="interaction-block">
        <input placeholder="Piši..." type="text" onChange={(e) => setMessage(e.target.value)}/>
        <button type="button" onClick={handleSend}>Posalji</button>
      </div>
    </div>
  );
}

export default NotificationComponentlk;