flowchart TD
    A[Landing Page] --> B[Sign In Page]
    A --> C[Sign Up Page]
    B --> D{Credentials Valid}
    D -->|Yes| E[Dashboard]
    D -->|No| B
    C --> F{Registration Successful}
    F -->|Yes| E
    F -->|No| C
    E --> G[Generate QR Code]
    E --> H[Scan QR Code]
    G --> I[Display QR Code]
    H --> J{QR Code Valid}
    J -->|Yes| K[Mark Attendance]
    J -->|No| L[Show Error]
    E --> M[Log Out]
    M --> A