package protocol

type User struct {
	ID    string `json:"id"`
	Name  string `json:"name"`
	Color string `json:"color"`
}

type Message struct {
	Type     string `json:"type"`
	DesignID string `json:"designId"`
	User     User   `json:"user"`
	Payload  any    `json:"payload"`
}
