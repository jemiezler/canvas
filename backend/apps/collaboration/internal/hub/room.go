package hub

type Room struct {
	ID         string
	Clients    map[*Client]bool
	Register   chan *Client
	Unregister chan *Client
	Broadcast  chan []byte
}

func NewRoom(id string) *Room {
	return &Room{
		ID:         id,
		Clients:    make(map[*Client]bool),
		Register:   make(chan *Client),
		Unregister: make(chan *Client),
		Broadcast:  make(chan []byte),
	}
}

func (r *Room) Run() {
	for {
		select {
		case c := <-r.Register:
			r.Clients[c] = true

		case c := <-r.Unregister:
			if _, ok := r.Clients[c]; ok {
				delete(r.Clients, c)
				close(c.Send)
			}

		case msg := <-r.Broadcast:
			for c := range r.Clients {
				select {
				case c.Send <- msg:
				default:
					delete(r.Clients, c)
					close(c.Send)
				}
			}
		}
	}
}
