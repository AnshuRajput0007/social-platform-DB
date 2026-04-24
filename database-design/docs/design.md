# 📊 Database Design — Social Platform

## Approach
The schema is designed using a relational model to ensure data consistency and strong relationships.

## Tables
- Users → stores user data
- Posts → stores content
- Likes → many-to-many relation
- Comments → user interactions

## Key Decisions
- Used foreign keys for integrity
- Used UNIQUE constraint to prevent duplicate likes
- Indexed frequently queried fields

## Scalability
- Indexing improves performance
- Can use partitioning for large datasets
- Read replicas can be used for scaling reads

## Future Improvements
- Add followers system
- Add notifications
- Add media storage optimization