# Code Blocks Presentation

This document demonstrates syntax highlighting for various programming languages and mermaid diagrams using the markdown to HTML converter.

## JavaScript

```javascript
// JavaScript code example
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(x => x * 2);

class Calculator {
    constructor() {
        this.history = [];
    }
    
    add(a, b) {
        const result = a + b;
        this.history.push(`${a} + ${b} = ${result}`);
        return result;
    }
}

// Async/await example
async function fetchUserData(userId) {
    try {
        const response = await fetch(`/api/users/${userId}`);
        const userData = await response.json();
        return userData;
    } catch (error) {
        console.error('Error fetching user:', error);
        throw error;
    }
}
```

## Python

```python
# Python code example
import asyncio
from typing import List, Dict, Optional
import json

class DataProcessor:
    def __init__(self, config: Dict[str, str]):
        self.config = config
        self.processed_items = []
    
    def process_data(self, data: List[Dict]) -> List[Dict]:
        """Process a list of data items."""
        for item in data:
            if self._is_valid(item):
                processed = self._transform(item)
                self.processed_items.append(processed)
        
        return self.processed_items
    
    def _is_valid(self, item: Dict) -> bool:
        """Check if item is valid."""
        return 'id' in item and 'name' in item
    
    def _transform(self, item: Dict) -> Dict:
        """Transform item data."""
        return {
            'id': item['id'],
            'name': item['name'].upper(),
            'processed_at': datetime.now().isoformat()
        }

# Decorator example
def timing_decorator(func):
    def wrapper(*args, **kwargs):
        start_time = time.time()
        result = func(*args, **kwargs)
        end_time = time.time()
        print(f"{func.__name__} took {end_time - start_time:.2f} seconds")
        return result
    return wrapper

@timing_decorator
def slow_function():
    time.sleep(2)
    return "Done!"
```

## HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sample HTML Page</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #f5f5f5;
        }
        
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 2rem;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .button {
            background-color: #007bff;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            transition: background-color 0.3s ease;
        }
        
        .button:hover {
            background-color: #0056b3;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Welcome to our site!</h1>
        <p>This is a sample paragraph with <strong>bold text</strong> and <em>italic text</em>.</p>
        
        <form>
            <label for="email">Email:</label>
            <input type="email" id="email" name="email" required>
            
            <button type="submit" class="button">Submit</button>
        </form>
        
        <script>
            document.addEventListener('DOMContentLoaded', function() {
                console.log('Page loaded successfully!');
                
                const button = document.querySelector('.button');
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    alert('Button clicked!');
                });
            });
        </script>
    </div>
</body>
</html>
```

## CSS

```css
/* CSS styling example */
:root {
    --primary-color: #3498db;
    --secondary-color: #2c3e50;
    --success-color: #27ae60;
    --warning-color: #f39c12;
    --danger-color: #e74c3c;
    --font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: var(--font-family);
    line-height: 1.6;
    color: var(--secondary-color);
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
}

.card {
    background: white;
    border-radius: 12px;
    padding: 2rem;
    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.15);
}

.btn {
    display: inline-block;
    padding: 12px 24px;
    background: var(--primary-color);
    color: white;
    text-decoration: none;
    border-radius: 6px;
    font-weight: 500;
    transition: all 0.3s ease;
    border: none;
    cursor: pointer;
}

.btn:hover {
    background: #2980b9;
    transform: translateY(-2px);
}

.btn--success { background: var(--success-color); }
.btn--warning { background: var(--warning-color); }
.btn--danger { background: var(--danger-color); }

@media (max-width: 768px) {
    .container {
        padding: 1rem;
    }
    
    .card {
        padding: 1.5rem;
    }
}
```

## JSON

```json
{
    "name": "md-to-html-converter",
    "version": "1.0.0",
    "description": "A markdown to HTML converter with syntax highlighting and mermaid support",
    "main": "index.js",
    "scripts": {
        "start": "node cli.js",
        "test": "node test.js",
        "dev": "nodemon index.js"
    },
    "dependencies": {
        "marked": "^16.3.0",
        "marked-highlight": "^2.2.2",
        "highlight.js": "^11.9.0",
        "puppeteer": "^24.23.0",
        "axios": "^1.12.2",
        "mime-types": "^3.0.1"
    },
    "devDependencies": {
        "nodemon": "^3.0.0"
    },
    "keywords": [
        "markdown",
        "html",
        "converter",
        "mermaid",
        "syntax-highlighting"
    ],
    "author": "Your Name",
    "license": "MIT",
    "repository": {
        "type": "git",
        "url": "https://github.com/yourusername/md-to-html-converter.git"
    },
    "bugs": {
        "url": "https://github.com/yourusername/md-to-html-converter/issues"
    },
    "homepage": "https://github.com/yourusername/md-to-html-converter#readme"
}
```

## SQL

```sql
-- SQL database schema and queries
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE posts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    content TEXT,
    published_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert sample data
INSERT INTO users (username, email, password_hash) VALUES
('john_doe', 'john@example.com', '$2b$10$...'),
('jane_smith', 'jane@example.com', '$2b$10$...'),
('bob_wilson', 'bob@example.com', '$2b$10$...');

-- Complex query with joins and aggregations
SELECT 
    u.username,
    u.email,
    COUNT(p.id) as post_count,
    MAX(p.created_at) as last_post_date,
    CASE 
        WHEN COUNT(p.id) > 10 THEN 'Active'
        WHEN COUNT(p.id) > 5 THEN 'Moderate'
        ELSE 'Inactive'
    END as activity_level
FROM users u
LEFT JOIN posts p ON u.id = p.user_id
WHERE u.is_active = TRUE
GROUP BY u.id, u.username, u.email
HAVING COUNT(p.id) > 0
ORDER BY post_count DESC, last_post_date DESC
LIMIT 10;
```

## Bash/Shell

```bash
#!/bin/bash

# Shell script example
set -euo pipefail

# Configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOG_FILE="${SCRIPT_DIR}/converter.log"
BACKUP_DIR="${SCRIPT_DIR}/backups"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Functions
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1" | tee -a "$LOG_FILE"
}

error() {
    echo -e "${RED}[ERROR]${NC} $1" | tee -a "$LOG_FILE"
    exit 1
}

success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1" | tee -a "$LOG_FILE"
}

warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1" | tee -a "$LOG_FILE"
}

# Main function
main() {
    log "Starting markdown conversion process..."
    
    # Check if input file exists
    if [[ ! -f "$1" ]]; then
        error "Input file '$1' does not exist"
    fi
    
    # Create backup directory
    mkdir -p "$BACKUP_DIR"
    
    # Generate output filename
    input_file="$1"
    output_file="${input_file%.md}.html"
    
    # Convert markdown to HTML
    if node cli.js "$input_file" "$output_file"; then
        success "Successfully converted '$input_file' to '$output_file'"
        
        # Create backup
        backup_file="${BACKUP_DIR}/$(basename "$input_file")_$(date +%Y%m%d_%H%M%S).md"
        cp "$input_file" "$backup_file"
        log "Created backup: $backup_file"
        
    else
        error "Failed to convert '$input_file'"
    fi
}

# Check arguments
if [[ $# -eq 0 ]]; then
    echo "Usage: $0 <markdown_file>"
    exit 1
fi

# Run main function
main "$@"
```

## Rust

```rust
// Rust code example
use std::collections::HashMap;
use std::fs::File;
use std::io::{self, BufRead, BufReader, Write};
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
struct User {
    id: u32,
    username: String,
    email: String,
    is_active: bool,
}

#[derive(Debug, Serialize, Deserialize)]
struct Post {
    id: u32,
    user_id: u32,
    title: String,
    content: String,
    created_at: String,
}

struct Database {
    users: HashMap<u32, User>,
    posts: HashMap<u32, Post>,
    next_user_id: u32,
    next_post_id: u32,
}

impl Database {
    fn new() -> Self {
        Self {
            users: HashMap::new(),
            posts: HashMap::new(),
            next_user_id: 1,
            next_post_id: 1,
        }
    }
    
    fn add_user(&mut self, username: String, email: String) -> Result<u32, String> {
        // Check if username already exists
        for user in self.users.values() {
            if user.username == username {
                return Err("Username already exists".to_string());
            }
        }
        
        let user = User {
            id: self.next_user_id,
            username,
            email,
            is_active: true,
        };
        
        self.users.insert(self.next_user_id, user);
        self.next_user_id += 1;
        
        Ok(self.next_user_id - 1)
    }
    
    fn get_user(&self, id: u32) -> Option<&User> {
        self.users.get(&id)
    }
    
    fn add_post(&mut self, user_id: u32, title: String, content: String) -> Result<u32, String> {
        if !self.users.contains_key(&user_id) {
            return Err("User not found".to_string());
        }
        
        let post = Post {
            id: self.next_post_id,
            user_id,
            title,
            content,
            created_at: chrono::Utc::now().to_rfc3339(),
        };
        
        self.posts.insert(self.next_post_id, post);
        self.next_post_id += 1;
        
        Ok(self.next_post_id - 1)
    }
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let mut db = Database::new();
    
    // Add some users
    let user1_id = db.add_user("john_doe".to_string(), "john@example.com".to_string())?;
    let user2_id = db.add_user("jane_smith".to_string(), "jane@example.com".to_string())?;
    
    // Add some posts
    db.add_post(user1_id, "Hello World".to_string(), "This is my first post!".to_string())?;
    db.add_post(user2_id, "Rust is awesome".to_string(), "Learning Rust has been great!".to_string())?;
    
    // Print user info
    if let Some(user) = db.get_user(user1_id) {
        println!("User: {:?}", user);
    }
    
    Ok(())
}
```

## Go

```go
// Go code example
package main

import (
    "encoding/json"
    "fmt"
    "log"
    "net/http"
    "strconv"
    "time"
)

// User represents a user in the system
type User struct {
    ID        int       `json:"id"`
    Username  string    `json:"username"`
    Email     string    `json:"email"`
    CreatedAt time.Time `json:"created_at"`
    IsActive  bool      `json:"is_active"`
}

// Post represents a blog post
type Post struct {
    ID        int       `json:"id"`
    UserID    int       `json:"user_id"`
    Title     string    `json:"title"`
    Content   string    `json:"content"`
    CreatedAt time.Time `json:"created_at"`
}

// Database simulates a simple in-memory database
type Database struct {
    users map[int]*User
    posts map[int]*Post
    nextUserID int
    nextPostID int
}

// NewDatabase creates a new database instance
func NewDatabase() *Database {
    return &Database{
        users: make(map[int]*User),
        posts: make(map[int]*Post),
        nextUserID: 1,
        nextPostID: 1,
    }
}

// AddUser adds a new user to the database
func (db *Database) AddUser(username, email string) (*User, error) {
    // Check if username already exists
    for _, user := range db.users {
        if user.Username == username {
            return nil, fmt.Errorf("username already exists")
        }
    }
    
    user := &User{
        ID:        db.nextUserID,
        Username:  username,
        Email:     email,
        CreatedAt: time.Now(),
        IsActive:  true,
    }
    
    db.users[db.nextUserID] = user
    db.nextUserID++
    
    return user, nil
}

// GetUser retrieves a user by ID
func (db *Database) GetUser(id int) (*User, bool) {
    user, exists := db.users[id]
    return user, exists
}

// AddPost adds a new post to the database
func (db *Database) AddPost(userID int, title, content string) (*Post, error) {
    if _, exists := db.users[userID]; !exists {
        return nil, fmt.Errorf("user not found")
    }
    
    post := &Post{
        ID:        db.nextPostID,
        UserID:    userID,
        Title:     title,
        Content:   content,
        CreatedAt: time.Now(),
    }
    
    db.posts[db.nextPostID] = post
    db.nextPostID++
    
    return post, nil
}

// HTTP handlers
func (db *Database) handleUsers(w http.ResponseWriter, r *http.Request) {
    switch r.Method {
    case http.MethodGet:
        db.getUsers(w, r)
    case http.MethodPost:
        db.createUser(w, r)
    default:
        http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
    }
}

func (db *Database) getUsers(w http.ResponseWriter, r *http.Request) {
    users := make([]*User, 0, len(db.users))
    for _, user := range db.users {
        users = append(users, user)
    }
    
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(users)
}

func (db *Database) createUser(w http.ResponseWriter, r *http.Request) {
    var req struct {
        Username string `json:"username"`
        Email    string `json:"email"`
    }
    
    if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
        http.Error(w, "Invalid JSON", http.StatusBadRequest)
        return
    }
    
    user, err := db.AddUser(req.Username, req.Email)
    if err != nil {
        http.Error(w, err.Error(), http.StatusBadRequest)
        return
    }
    
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(http.StatusCreated)
    json.NewEncoder(w).Encode(user)
}

func main() {
    db := NewDatabase()
    
    // Add some sample data
    user1, _ := db.AddUser("john_doe", "john@example.com")
    user2, _ := db.AddUser("jane_smith", "jane@example.com")
    
    db.AddPost(user1.ID, "Hello World", "This is my first post!")
    db.AddPost(user2.ID, "Go is awesome", "Learning Go has been great!")
    
    // Set up HTTP routes
    http.HandleFunc("/users", db.handleUsers)
    
    fmt.Println("Server starting on :8080")
    log.Fatal(http.ListenAndServe(":8080", nil))
}
```

## Mermaid Diagrams

### Flowchart

```mermaid
graph TD
    A[Start] --> B{Is it working?}
    B -->|Yes| C[Great!]
    B -->|No| D[Debug]
    D --> E[Fix issues]
    E --> B
    C --> F[End]
    
    style A fill:#e1f5fe
    style C fill:#c8e6c9
    style F fill:#c8e6c9
    style D fill:#ffcdd2
    style E fill:#fff3e0
```

### Sequence Diagram

```mermaid
sequenceDiagram
    participant User
    participant Converter
    participant Mermaid
    participant Browser
    
    User->>Converter: Convert markdown
    Converter->>Mermaid: Render diagrams
    Mermaid-->>Converter: Return SVG
    Converter->>Browser: Generate HTML
    Browser-->>User: Display result
    
    Note over User,Browser: Complete conversion process
```

### Class Diagram

```mermaid
classDiagram
    class MarkdownToHtmlConverter {
        +convertMarkdownToHtml()
        +convertFile()
        +processMermaidDiagrams()
        +processMermaidDiagramsStatic()
        -setupMarked()
        -renderMermaidToSvg()
    }
    
    class MarkedRenderer {
        +code()
        +heading()
        +paragraph()
    }
    
    class MermaidProcessor {
        +processDiagrams()
        +renderToSvg()
    }
    
    MarkdownToHtmlConverter --> MarkedRenderer
    MarkdownToHtmlConverter --> MermaidProcessor
```

### Gantt Chart

```mermaid
gantt
    title Project Timeline
    dateFormat  YYYY-MM-DD
    section Phase 1
    Setup           :done,    setup, 2024-01-01, 2024-01-03
    Development     :active,  dev, 2024-01-04, 2024-01-10
    section Phase 2
    Testing         :         test, 2024-01-11, 2024-01-15
    Deployment      :         deploy, 2024-01-16, 2024-01-18
    section Phase 3
    Documentation   :         docs, 2024-01-19, 2024-01-22
    Release         :         release, 2024-01-23, 2024-01-25
```

### State Diagram

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Processing : convert()
    Processing --> Success : success
    Processing --> Error : failure
    Success --> Idle : reset()
    Error --> Idle : reset()
    
    state Processing {
        [*] --> ParseMarkdown
        ParseMarkdown --> ProcessMermaid
        ProcessMermaid --> GenerateHTML
        GenerateHTML --> [*]
    }
    
    state Error {
        [*] --> LogError
        LogError --> [*]
    }
```

### Pie Chart

```mermaid
pie title Programming Languages Used
    "JavaScript" : 35
    "Python" : 25
    "Go" : 15
    "Rust" : 10
    "Other" : 15
```

### Git Graph

```mermaid
gitgraph
    commit id: "Initial commit"
    commit id: "Add syntax highlighting"
    branch feature/mermaid
    checkout feature/mermaid
    commit id: "Add mermaid support"
    commit id: "Fix HTML entities"
    checkout main
    merge feature/mermaid
    commit id: "Release v1.0"
```

## Summary

This presentation demonstrates the syntax highlighting capabilities for various programming languages:

- **JavaScript** - Modern ES6+ features, classes, async/await
- **Python** - Type hints, decorators, async programming
- **HTML** - Complete HTML document with CSS and JavaScript
- **CSS** - Modern CSS with custom properties and responsive design
- **JSON** - Package.json configuration
- **SQL** - Database schema and complex queries
- **Bash/Shell** - Complete shell script with error handling
- **Rust** - Ownership, error handling, and structs
- **Go** - HTTP server, structs, and methods

And various **Mermaid diagrams**:
- Flowcharts
- Sequence diagrams
- Class diagrams
- Gantt charts
- State diagrams
- Pie charts
- Git graphs

All code blocks are properly syntax highlighted while mermaid diagrams are rendered as interactive SVG graphics!
