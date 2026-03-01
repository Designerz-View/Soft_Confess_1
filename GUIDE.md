# Quick Customization Guide

## Change Names

**File:** `dev.config.json`  
**Line:** 2

```json
"names": "Your & Names"
```

---

## Change Final Message

**File:** `dev.config.json`  
**Line:** 3

```json
"finalMessage": "Write your heartfelt message here. Make it special! 💕"
```

---

## Change Step Messages

**File:** `pages/index.tsx`

### Step 2 (Line ~70)
```typescript
🌟 Do you remember the first time our eyes met?...
```

### Step 3 (Line ~90)
```typescript
💫 Every laugh we shared...
```

### Step 4 (Line ~110)
```typescript
🎀 From late-night talks to silly jokes...
```

---

## Change Colors

**File:** `dev.config.json`  
**Lines:** 4-8

```json
"theme": { 
  "primary": "#FF69B4",   ← Main pink color
  "accent": "#D7FFE7",    ← Button color  
  "muted": "#EDE6FF"      ← Background
}
```

---

That's it! Just edit and restart: `npm run dev`
