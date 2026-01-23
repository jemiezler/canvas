package ws

import (
	"collaboration/internal/hub"
	"collaboration/internal/protocol"
	"log/slog"

	"github.com/gofiber/contrib/v3/websocket"
)

func Handler(h *hub.Hub) func(*websocket.Conn) {
	return func(c *websocket.Conn) {

		// ---- JOIN MESSAGE ----
		var join protocol.Message
		if err := c.ReadJSON(&join); err != nil {
			slog.Error("failed to read join message", "error", err)
			return
		}

		room := h.GetRoom(join.DesignID)

		client := &hub.Client{
			ID:   join.User.ID,
			Conn: c,
			Send: make(chan []byte, 256),
			Room: room,
		}

		room.Register <- client

		go writePump(client)
		readPump(client)
	}
}

func readPump(c *hub.Client) {
	defer func() {
		c.Room.Unregister <- c
		c.Conn.Close()
	}()

	for {
		_, msg, err := c.Conn.ReadMessage()
		if err != nil {
			slog.Error("failed to read message", "error", err)
			break
		}
		c.Room.Broadcast <- msg
	}
}

func writePump(c *hub.Client) {
	defer c.Conn.Close()

	for msg := range c.Send {
		if err := c.Conn.WriteMessage(websocket.TextMessage, msg); err != nil {
			slog.Error("failed to write message", "error", err)
			break
		}
	}
}
