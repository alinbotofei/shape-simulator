# Debug & Troubleshooting Guide

## Quick Start
```bash
cd C:\Users\Alin\shape-simulator
npm run dev
# Open http://localhost:5174 in browser
# Press F12 to open DevTools Console
```

## What Should Work After Steps 1-7

### Visual
- Rectangular canvas area visible (dark blue background)
- "Shapes:" and "Area:" labels in top-left stats panel
- Both starting at 0

### Behavior After 1 Second
- One circle should appear at top-middle
- Circle should fall downward
- Circle should disappear when it reaches bottom
- Stats should show "Shapes: 1" then "Shapes: 0" after 1 sec

### Clicking
- Click inside canvas → new shape appears at click position
- Click on shape → shape disappears immediately

### Stats Updates
- "Shapes: X" updates to count of visible shapes
- "Area: XXXX px²" updates to total pixel area

---

## Common Issues & Solutions

### Issue 1: Black Screen or No Canvas
**Symptoms**: Page loads but canvas not visible

**Likely Cause**: PIXI initialization failed

**Debug**:
```javascript
// Add to App.js after this.pixi = new PIXI.Application()
console.log('PIXI initialized:', this.pixi);
console.log('Canvas:', this.pixi.canvas);
console.log('Root element:', this.root);
```

**Check**: 
- Is `<div id="game-root">` in index.html?
- Is PIXI canvas appending to correct element?

**Fix**:
- Verify `root` parameter in App constructor
- Check element exists before append

---

### Issue 2: "PIXI.Mask.GeometryMask is not a function"
**Symptoms**: Console error about Mask API

**Likely Cause**: PIXI v8.4.0 may use different Mask API

**Debug**: Check PIXI docs for v8.4.0 mask usage

**Solutions**:
```javascript
// Current (may not work):
const mask = new PIXI.Mask.GeometryMask(maskShape);

// Try instead:
const mask = new PIXI.MaskData(maskShape);

// Or:
const mask = PIXI.Mask.create(maskShape);

// Or use sprite mask:
const maskTexture = this.pixi.renderer.generateTexture(maskShape);
const maskSprite = new PIXI.Sprite(maskTexture);
this.shapesContainer.mask = maskSprite;
```

---

### Issue 3: Shapes Not Visible
**Symptoms**: Stats increase but no shapes on canvas

**Likely Cause**: 
- Shape not added to container
- Shape behind mask
- PIXI rendering issue

**Debug**:
```javascript
// In ShapeManager.add():
console.log('Adding shape:', shape);
console.log('Pixel object:', shape.pixiObject);
console.log('Container children:', gameArea.getShapesContainer().children);
```

**Check**:
- Does pixiObject exist after construction?
- Is it actually added to container?
- Does mask hide everything?

---

### Issue 4: Shapes Don't Move
**Symptoms**: Shapes visible but don't fall

**Likely Cause**: 
- Gravity not applied
- deltaTime issue
- update() not called

**Debug**:
```javascript
// In BaseShape.update():
console.log('Update:', { x: this.x, y: this.y, vy: this.vy });
```

**Check**:
- Is ticker calling ShapeManager.update()?
- Is deltaTime > 0?
- Is gravity > 0?

---

### Issue 5: Click Detection Not Working
**Symptoms**: Clicks don't spawn shapes

**Likely Cause**:
- Pointer events not enabled
- Container eventMode wrong
- Point coordinate issue

**Debug**:
```javascript
// In GameArea.setupPointerEvents():
this.container.eventMode = 'static';  // Make sure this is set
console.log('Container eventMode:', this.container.eventMode);
```

**Check**:
- Is `container.eventMode = 'static'`?
- Are click coordinates correct?
- Is 'click' event emitting?

---

### Issue 6: Stats Not Updating
**Symptoms**: Stats stay at 0 or don't update

**Likely Cause**:
- StatsPanel not receiving updates
- Update() not called
- HTML elements not found

**Debug**:
```javascript
// In StatsPanel.update():
console.log('Stats update:', stats);
console.log('Count element:', this.countElement);
console.log('Area element:', this.areaElement);
```

**Check**:
- Are HTML elements created? (check render())
- Is update() called from App ticker?
- Are stats values correct?

---

### Issue 7: Memory Leak / Objects Not Cleaned Up
**Symptoms**: Performance degrades over time

**Likely Cause**: 
- Shapes not destroyed properly
- PIXI objects not removed
- References kept in memory

**Debug**:
```javascript
// In ShapeManager.removeAt():
console.log('Removing shape at', index);
console.log('Before:', this.shapes.length);
// ... removal code ...
console.log('After:', this.shapes.length);
```

**Check**:
- Is destroy() called on removed shapes?
- Is pixiObject removed from parent?
- Are references cleared?

---

### Issue 8: Mobile Click Not Working
**Symptoms**: Works on desktop, not on mobile

**Fix**: PIXI should handle this with `pointertap`

**Verify**:
- Is using `pointertap` not `click`? ✓ (already in code)
- Test on mobile device or Chrome DevTools mobile view

---

## Browser Console Diagnostics

### Check PIXI version
```javascript
console.log(PIXI.VERSION);  // Should be 8.x
```

### Check app state
```javascript
console.log(window.app);  // If exported from main.js
```

### Check DOM elements
```javascript
document.getElementById('game-root');        // Should exist
document.getElementById('stats-panel');      // Should exist
document.querySelector('canvas');            // Should exist
```

### Check ticker
```javascript
app.pixi.ticker.running;        // Should be true
app.pixi.ticker.FPS;           // Should be ~60
```

---

## Deployment to Vercel

### Before Deploying
1. All debug console.logs removed
2. All console errors fixed
3. Tested on desktop + mobile
4. Git committed and pushed

### Steps
```bash
git add .
git commit -m "feat: implement core shape simulator"
git push origin main

# Then push to Vercel:
# 1. Connect GitHub repo to Vercel
# 2. Vercel auto-deploys on push
# 3. Live on vercel.com domain
```

---

## Performance Profiling

### If Game Lags
1. Open DevTools → Performance tab
2. Record 5 seconds
3. Look for:
   - Long draw calls
   - Garbage collection spikes
   - Heavy compute in update loop

### Optimization Checklist
- [ ] Remove console.logs in hot path
- [ ] Limit max shapes (maxShapes = 80)
- [ ] Reuse objects where possible
- [ ] Check devicePixelRatio on init

---

## Testing Checklist

When app loads, manually verify:
- [ ] Canvas visible?
- [ ] Stats panel visible?
- [ ] After 1 sec, first shape appears?
- [ ] Shape falls?
- [ ] Shape disappears at bottom?
- [ ] "Shapes: 1" → "Shapes: 0"?
- [ ] Click inside creates shape at cursor?
- [ ] Click on shape removes it?
- [ ] Area updates correctly?
- [ ] No console errors?

---

## Next Steps After Debugging

1. **Fix Issues** (priority: PIXI mask, then CSS, then logic)
2. **Add Bonus Shapes** (PolygonShape, StarShape)
3. **Add Controls** (gravity, spawn rate sliders)
4. **Test Mobile** (viewport, touch, performance)
5. **Deploy** (GitHub + Vercel)

---

## Files to Check First

1. `src/App.js` - Line 15: PIXI initialization
2. `src/GameArea.js` - Line 20-25: Mask creation
3. `src/styles.css` - Add `.stat-*` classes
4. Browser DevTools Console - Check for errors
