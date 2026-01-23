package utils

import (
	"log"
	"os"
	"strconv"
	"time"

	"github.com/joho/godotenv"
)

func GetEnv(key string) *Env {
	return &Env{
		Key:   key,
		Value: os.Getenv(key),
	}
}

func LoadEnv() {
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found")
	}
}

type Env struct {
	Key   string
	Value string
}

func (e *Env) AsString() string {
	return e.Value
}

func (e *Env) AsInt() int {
	if val, err := strconv.Atoi(e.Value); err == nil {
		return val
	}
	return 0
}

func (e *Env) AsUint64() uint64 {
	if val, err := strconv.ParseUint(e.Value, 10, 64); err == nil {
		return val
	}
	return 0
}

func (e *Env) AsDuration() time.Duration {
	return time.Duration(e.AsInt()) * time.Second
}
