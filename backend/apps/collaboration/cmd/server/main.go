package main

import (
	"log/slog"
	"packages/config"

	"collaboration/internal/hub"
	"collaboration/internal/ws"

	"github.com/gofiber/contrib/v3/websocket"
	"github.com/gofiber/fiber/v3"
)

func main() {
	app := fiber.New()
	h := hub.NewHub()
	config.InitLogger(&config.Logger{Level: "debug", Format: "console"}, "collaboration")

	// Middleware to check if the connection is a websocket upgrade
	app.Use("/ws", func(c fiber.Ctx) error {
		if websocket.IsWebSocketUpgrade(c) {
			return c.Next()
		}
		return fiber.ErrUpgradeRequired
	})

	app.Get("/ws", websocket.New(ws.Handler(h)))

	slog.Info("Collaboration service running on :8081")
	app.Listen(":8081")
}
