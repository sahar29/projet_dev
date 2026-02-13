# TODO: Update User.js to Mongoose Model with Password Hashing
stage-platform/
│
├── backend/        # Node.js + Express
│   ├── package.json
│   ├── server.js
│   ├── config/
│   │    └── db.js
│   ├── models/
│   │    ├── User.js
│   │    ├── StudentProfile.js
│   │    ├── InternshipOffer.js
│   │    └── Application.js
│   ├── routes/
│   │    ├── auth.js
│   │    ├── users.js
│   │    ├── students.js
│   │    ├── offers.js
│   │    └── applications.js
│   └── middleware/
│        └── authMiddleware.js
│
└── frontend/       # Angular
    ├── package.json
    ├── angular.json
    ├── src/
        ├── app/
        │   ├── auth/
        │   ├── students/
        │   ├── offers/
        │   ├── applications/
        │   └── shared/
        └── assets/

src/app/
├─ auth/
│  ├─ auth.component.ts
│  ├─ auth.component.html
│  └─ auth.component.css
├─ students/
│  ├─ students.component.ts
│  ├─ students.component.html
│  ├─ students.component.css
│  └─ students.service.ts
├─ offers/
│  ├─ offers.component.ts
│  ├─ offers.component.html
│  ├─ offers.component.css
│  └─ offers.service.ts
├─ recommendations/
│  ├─ recommendations.component.ts
│  ├─ recommendations.component.html
│  └─ recommendations.component.css
├─ shared/
│  ├─ api.service.ts
│  └─ api.service.spec.ts
└─ app.routes.ts
