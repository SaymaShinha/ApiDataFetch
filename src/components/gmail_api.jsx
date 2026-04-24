import { useState, useEffect } from "react";


function GmailApi() {
  const [messages, setMessages] = useState([]);
  const [threads, setThreads] = useState([]);
  const [token, setToken] = useState("");

  // 1. INIT GOOGLE AUTH
  useEffect(() => {
    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id:
        "900236669858-uecdagtvik8gb47cqqinrn38qe0aiaee.apps.googleusercontent.com",
      scope: "https://www.googleapis.com/auth/gmail.readonly",
      callback: (resp) => {
        setToken(resp.access_token);
      },
    });

    // auto login button trigger example
    window.login = () => {
      tokenClient.requestAccessToken();
    };
  }, []);

  // 2. GET MESSAGE LIST
  const getMessages = async () => {
    const res = await fetch(
      "https://gmail.googleapis.com/gmail/v1/users/me/messages",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const data = await res.json();
    setMessages(data.messages || []);
  };

  // 3. GET SINGLE MESSAGE DETAIL
  const getMessage = async (id) => {
    const res = await fetch(
      `https://gmail.googleapis.com/gmail/v1/users/me/messages/${id}?format=full`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return await res.json();
  };

  // 4. FETCH ALL THREAD MESSAGES CLEANLY
  useEffect(() => {
    const fetchThreads = async () => {
      const results = await Promise.all(
        messages.map((msg) => getMessage(msg.threadId)),
      );

      setThreads(results);
    };

    if (messages.length > 0 && token) {
      fetchThreads();
    }
  }, [messages, token]);

  return (
    <div>
      <h2>Gmail Inbox</h2>

      <button onClick={() => window.login()}>Login</button>

      <button onClick={getMessages} disabled={!token}>
        Load Emails
      </button>

      {/* EMAIL LIST */}
      <div>
        {threads.map((mail, i) => (
          <div key={i} style={{ border: "1px solid gray", margin: 5 }}>
            <p>
              <b>Snippet:</b> {mail.snippet}
            </p>
            <p>
              <b>ID:</b> {mail.id}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GmailApi;