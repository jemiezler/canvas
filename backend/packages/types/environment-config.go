package types

import "time"

type Server struct {
	Port    string
	AppName string
}

type Secret struct {
	JwtSecret        string
	JwtRefreshSecret string
	JwtDuration      time.Duration
}

type Logger struct {
	Level  string
	Format string
}

type Database struct {
	Uri string
}
