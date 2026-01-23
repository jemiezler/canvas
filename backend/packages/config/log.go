package config

import (
	"context"
	"fmt"
	"io"
	"log/slog"
	"os"
	"strings"
	"sync"
)

const (
	Reset   = "\033[0m"
	Red     = "\033[31m"
	Green   = "\033[32m"
	Yellow  = "\033[33m"
	Blue    = "\033[34m"
	Magenta = "\033[35m"
	Cyan    = "\033[36m"
	White   = "\033[37m"
)

type ConsoleHandler struct {
	slog.Handler
	appName string
	w       io.Writer
	mu      *sync.Mutex
}

func NewConsoleHandler(w io.Writer, appName string, opts *slog.HandlerOptions) *ConsoleHandler {
	return &ConsoleHandler{
		Handler: slog.NewTextHandler(w, opts),
		appName: appName,
		w:       w,
		mu:      &sync.Mutex{},
	}
}

func (h *ConsoleHandler) Handle(ctx context.Context, r slog.Record) error {
	level := r.Level.String()
	timeStr := r.Time.Format("2006/01/02 15:04:05")
	msg := r.Message

	levelColor := Reset
	switch r.Level {
	case slog.LevelDebug:
		levelColor = Magenta
	case slog.LevelInfo:
		levelColor = Green
	case slog.LevelWarn:
		levelColor = Yellow
	case slog.LevelError:
		levelColor = Red
	}

	h.mu.Lock()
	defer h.mu.Unlock()

	fmt.Fprintf(h.w, "%s[%s]%s %s %s[%s]%s %s", Cyan, h.appName, Reset, timeStr, levelColor, level, Reset, msg)

	r.Attrs(func(a slog.Attr) bool {
		fmt.Fprintf(h.w, " %s=%v", a.Key, a.Value)
		return true
	})

	fmt.Fprintln(h.w)
	return nil
}

type Logger struct {
	Level  string
	Format string
}

func InitLogger(cfg *Logger, appName string) {
	var handler slog.Handler
	var level slog.Level

	switch strings.ToUpper(cfg.Level) {
	case "DEBUG":
		level = slog.LevelDebug
	case "INFO":
		level = slog.LevelInfo
	case "WARN":
		level = slog.LevelWarn
	case "ERROR":
		level = slog.LevelError
	default:
		level = slog.LevelInfo
	}

	opts := &slog.HandlerOptions{
		Level: level,
	}

	if strings.ToUpper(cfg.Format) == "JSON" {
		handler = slog.NewJSONHandler(os.Stdout, opts)
	} else {
		handler = NewConsoleHandler(os.Stdout, appName, opts)
	}

	logger := slog.New(handler)
	slog.SetDefault(logger)
}
