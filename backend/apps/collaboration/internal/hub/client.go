package hub

import "github.com/gofiber/contrib/v3/websocket"

type Client struct {
	ID   string
	Conn *websocket.Conn
	Send chan []byte
	Room *Room
}
