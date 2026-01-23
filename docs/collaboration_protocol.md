
# Collaboration protocol

## 1️⃣ Design goals (lock these in)

This protocol is designed to be:

* ✅ **JSON-first** (easy to debug)
* ✅ **Stateless ops** (no hidden magic)
* ✅ **Room-based**
* ✅ **Last-write-wins (MVP)**
* ✅ **CRDT-upgradable later**

What we explicitly avoid:

* ❌ Binary
* ❌ Implicit side effects
* ❌ Tight coupling to Fabric internals

---

## 2️⃣ Connection lifecycle

### Client flow

```
Client
  └─ connect WebSocket
       └─ join room (designId)
            ├─ receive full document
            ├─ receive users list
            └─ start real-time ops
```

### URL example

```
/design/abc123
```

`abc123` = `designId` (room key)

---

## 3️⃣ Message envelope (IMPORTANT)

Every message MUST follow this shape:

```json
{
  "type": "op | presence | join | leave | sync | error",
  "designId": "abc123",
  "user": {
    "id": "u1",
    "name": "Alice",
    "color": "#3b82f6"
  },
  "payload": { }
}
```

Why this matters:

* extensible
* consistent logging
* easy to version later

---

## 4️⃣ Core message types

### 🔹 1. `join` (client → server)

```json
{
  "type": "join",
  "designId": "abc123",
  "user": {
    "id": "u1",
    "name": "Alice",
    "color": "#3b82f6"
  }
}
```

#### Server response

```json
{
  "type": "sync",
  "designId": "abc123",
  "payload": {
    "document": { /* full canvas JSON */ },
    "users": [
      { "id": "u2", "name": "Bob", "color": "#22c55e" }
    ]
  }
}
```

---

### 🔹 2. `op` (canvas operation)

> This is the heart of collaboration.

#### Client → Server

```json
{
  "type": "op",
  "designId": "abc123",
  "user": { "id": "u1" },
  "payload": {
    "opId": "op_001",
    "action": "update",
    "objectId": "rect_1",
    "data": {
      "x": 120,
      "y": 300
    }
  }
}
```

#### Server → Other clients

Same message, broadcasted.

---

#### Supported `action` values (Phase 1)

| Action   | Meaning                      |
| -------- | ---------------------------- |
| `add`    | object created               |
| `update` | move / resize / change props |
| `remove` | object deleted               |

---

### 🔹 3. `presence` (cursor)

#### Client → Server (throttled)

```json
{
  "type": "presence",
  "designId": "abc123",
  "user": { "id": "u1" },
  "payload": {
    "x": 540,
    "y": 220
  }
}
```

#### Server → Clients

Same message, broadcast.

> No history
> No persistence
> Purely ephemeral

---

### 🔹 4. `leave`

Sent automatically on disconnect.

```json
{
  "type": "leave",
  "designId": "abc123",
  "user": { "id": "u1" }
}
```

---

### 🔹 5. `error`

```json
{
  "type": "error",
  "payload": {
    "message": "Invalid operation"
  }
}
```

---

## 5️⃣ Canvas operation payload (IMPORTANT)

#### Object model (MVP)

Every object MUST have:

```json
{
  "id": "rect_1",
  "type": "rect | text | circle",
  "props": { }
}
```

---

### Example operations

#### ➕ Add object

```json
{
  "action": "add",
  "objectId": "rect_1",
  "data": {
    "type": "rect",
    "props": {
      "x": 100,
      "y": 200,
      "width": 300,
      "height": 150,
      "fill": "#60a5fa"
    }
  }
}
```

#### 🔄 Update object

```json
{
  "action": "update",
  "objectId": "rect_1",
  "data": {
    "x": 120,
    "y": 240
  }
}
```

#### ❌ Remove object

```json
{
  "action": "remove",
  "objectId": "rect_1"
}
```

---

## 6️⃣ Server responsibilities (MVP)

The Go server should:

* Keep **room state in memory**
* Apply ops sequentially
* Broadcast ops to others
* Persist full document occasionally

#### Server does NOT:

* ❌ resolve conflicts (LWW only)
* ❌ reorder ops
* ❌ understand Fabric internals

---

## 7️⃣ Client responsibilities

The client must:

* Apply remote ops to Fabric canvas
* Ignore own echoed ops (by `user.id`)
* Generate stable `objectId`s
* Throttle cursor updates
* Handle reconnect by re-sync

---

# 8️⃣ Why this protocol is CRDT-ready

Later, when you add CRDT:

#### What changes

```json
"payload": {
  "op": { /* CRDT op */ }
}
```

#### What stays the same

* message envelope
* WebSocket flow
* rooms
* presence
* persistence strategy

This is **huge** — it avoids rewrites.

---

## 🏁 MVP checklist (protocol)

You’re DONE with protocol when:

* [ ] You can log messages and understand them
* [ ] Two users see each other’s actions
* [ ] Reconnect reloads full doc
* [ ] Cursor movement is visible

If yes → ship it.

---

## 🚀 Next step (highly recommended)

Choose ONE:

1️⃣ **Go WebSocket server skeleton**
2️⃣ **Client-side op adapter (Fabric → protocol)**
3️⃣ **Presence rendering (remote cursors)**

Say the number and I’ll go deep, implementation-level next 👍

3. Message envelope (important)
4. Message types (client ↔ server)
5. Canvas ops (what you actually sync)
6. Presence (cursor, users)
7. Server responsibilities
8. Why this won’t block CRDT later

No code yet — just the protocol you’ll build on.

---

# 1️⃣ Design goals (lock these in)

This protocol is designed to be:

* ✅ **JSON-first** (easy to debug)
* ✅ **Stateless ops** (no hidden magic)
* ✅ **Room-based**
* ✅ **Last-write-wins (MVP)**
* ✅ **CRDT-upgradable later**

What we explicitly avoid:

* ❌ Binary
* ❌ Implicit side effects
* ❌ Tight coupling to Fabric internals

---

# 2️⃣ Connection lifecycle

### Client flow

```
Client
  └─ connect WebSocket
       └─ join room (designId)
            ├─ receive full document
            ├─ receive users list
            └─ start real-time ops
```

### URL example

```
/design/abc123
```

`abc123` = `designId` (room key)

---

# 3️⃣ Message envelope (IMPORTANT)

Every message MUST follow this shape:

```json
{
  "type": "op | presence | join | leave | sync | error",
  "designId": "abc123",
  "user": {
    "id": "u1",
    "name": "Alice",
    "color": "#3b82f6"
  },
  "payload": { }
}
```

Why this matters:

* extensible
* consistent logging
* easy to version later

---

# 4️⃣ Core message types

## 🔹 1. `join` (client → server)

```json
{
  "type": "join",
  "designId": "abc123",
  "user": {
    "id": "u1",
    "name": "Alice",
    "color": "#3b82f6"
  }
}
```

### Server response

```json
{
  "type": "sync",
  "designId": "abc123",
  "payload": {
    "document": { /* full canvas JSON */ },
    "users": [
      { "id": "u2", "name": "Bob", "color": "#22c55e" }
    ]
  }
}
```

---

## 🔹 2. `op` (canvas operation)

> This is the heart of collaboration.

### Client → Server

```json
{
  "type": "op",
  "designId": "abc123",
  "user": { "id": "u1" },
  "payload": {
    "opId": "op_001",
    "action": "update",
    "objectId": "rect_1",
    "data": {
      "x": 120,
      "y": 300
    }
  }
}
```

### Server → Other clients

Same message, broadcasted.

---

### Supported `action` values (Phase 1)

| Action   | Meaning                      |
| -------- | ---------------------------- |
| `add`    | object created               |
| `update` | move / resize / change props |
| `remove` | object deleted               |

---

## 🔹 3. `presence` (cursor)

### Client → Server (throttled)

```json
{
  "type": "presence",
  "designId": "abc123",
  "user": { "id": "u1" },
  "payload": {
    "x": 540,
    "y": 220
  }
}
```

### Server → Clients

Same message, broadcast.

> No history
> No persistence
> Purely ephemeral

---

## 🔹 4. `leave`

Sent automatically on disconnect.

```json
{
  "type": "leave",
  "designId": "abc123",
  "user": { "id": "u1" }
}
```

---

## 🔹 5. `error`

```json
{
  "type": "error",
  "payload": {
    "message": "Invalid operation"
  }
}
```

---

# 5️⃣ Canvas operation payload (IMPORTANT)

### Object model (MVP)

Every object MUST have:

```json
{
  "id": "rect_1",
  "type": "rect | text | circle",
  "props": { }
}
```

---

### Example operations

#### ➕ Add object

```json
{
  "action": "add",
  "objectId": "rect_1",
  "data": {
    "type": "rect",
    "props": {
      "x": 100,
      "y": 200,
      "width": 300,
      "height": 150,
      "fill": "#60a5fa"
    }
  }
}
```

#### 🔄 Update object

```json
{
  "action": "update",
  "objectId": "rect_1",
  "data": {
    "x": 120,
    "y": 240
  }
}
```

#### ❌ Remove object

```json
{
  "action": "remove",
  "objectId": "rect_1"
}
```

---

# 6️⃣ Server responsibilities (MVP)

The Go server should:

* Keep **room state in memory**
* Apply ops sequentially
* Broadcast ops to others
* Persist full document occasionally

### Server does NOT:

* ❌ resolve conflicts (LWW only)
* ❌ reorder ops
* ❌ understand Fabric internals

---

# 7️⃣ Client responsibilities

The client must:

* Apply remote ops to Fabric canvas
* Ignore own echoed ops (by `user.id`)
* Generate stable `objectId`s
* Throttle cursor updates
* Handle reconnect by re-sync

---

# 8️⃣ Why this protocol is CRDT-ready

Later, when you add CRDT:

### What changes

```json
"payload": {
  "op": { /* CRDT op */ }
}
```

### What stays the same

* message envelope
* WebSocket flow
* rooms
* presence
* persistence strategy

This is **huge** — it avoids rewrites.

---

# 🏁 MVP checklist (protocol)

You’re DONE with protocol when:

* [ ] You can log messages and understand them
* [ ] Two users see each other’s actions
* [ ] Reconnect reloads full doc
* [ ] Cursor movement is visible