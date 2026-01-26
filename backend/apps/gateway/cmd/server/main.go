package main

import (
	"gateway/internal/apps/config"
	"gateway/internal/apps/database"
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
	database.New(&config.New().Database)

	app.Listen(":" + config.New().Server.Port)
}
