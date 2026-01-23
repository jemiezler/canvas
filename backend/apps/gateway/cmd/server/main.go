package main

import (
	"gateway/internal/config"
	cfg "packages/config"

	"github.com/gofiber/fiber/v3"
)

func main() {
	app := fiber.New()
	cfg.InitLogger(
		&cfg.Logger{
			Level:  config.New().Logger.Level,
			Format: config.New().Logger.Format,
		}, "gateway")

	app.Listen(":" + config.New().Server.Port)
}
