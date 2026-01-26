package config

import (
	"packages/types"
	"packages/utils"
)

type Config struct {
	Server   types.Server
	Secret   types.Secret
	Logger   types.Logger
	Database types.Database
}

func New() *Config {
	utils.LoadEnv()
	return &Config{
		Server: types.Server{
			Port:    utils.GetEnv("APP_PORT").AsString(),
			AppName: utils.GetEnv("APP_NAME").AsString(),
		},
		Secret: types.Secret{
			JwtSecret:        utils.GetEnv("JWT_SECRET").AsString(),
			JwtRefreshSecret: utils.GetEnv("JWT_REFRESH_SECRET").AsString(),
			JwtDuration:      utils.GetEnv("JWT_DURATION").AsDuration(),
		},
		Logger: types.Logger{
			Level:  utils.GetEnv("LOG_LEVEL").AsString(),
			Format: utils.GetEnv("LOG_FORMAT").AsString(),
		},
		Database: types.Database{
			Uri: utils.GetEnv("POSTGRES_URI").AsString(),
		},
	}
}
