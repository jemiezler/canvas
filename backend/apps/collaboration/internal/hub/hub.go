package hub

import "sync"

type Hub struct {
	Rooms map[string]*Room
	mu    sync.Mutex
}

func NewHub() *Hub {
	return &Hub{Rooms: make(map[string]*Room)}
}

func (h *Hub) GetRoom(id string) *Room {
	h.mu.Lock()
	defer h.mu.Unlock()

	if r, ok := h.Rooms[id]; ok {
		return r
	}

	room := NewRoom(id)
	h.Rooms[id] = room
	go room.Run()

	return room
}
