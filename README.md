# CS Engineer Test

1. `npm i`
2. `npm run dev`
3. Navigate to `http://localhost:3000` in your browser
4. Follow the instructions below to complete the test

## Debug existing component (40 min)

- Embeddable has provided a React application. It contains partially broken component code with 3-4 bugs.
- These bugs are reasonably obvious when you run the application and all result in strange/broken graphs
- The application will begin with a blank white screen. This is intended. It’s a bug!
- Do your best to identify and fix the bugs
- Write a brief explanation of each bug and why the fix works. A paragraph or two is plenty.

### Bug 1: LineChart.tsx - Missing `LineElement` registration

**Location**: `src/components/LineChart.tsx`

**Problem**: When registering Chart.js components, `LineElement` was not included. Although it was imported on line 6, it wasn't included in `ChartJS.register()`.

**Effect**: The line chart wasn't rendering because Chart.js didn't have the necessary element registered to draw lines.

**Solution**: Add `LineElement` to the registration array:

```typescript
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement, // <-- added
  Title,
  Tooltip,
  Legend,
);
```

### Bug 2: LineChart.tsx - Negative multiplier

**Location**: `src/components/LineChart.tsx`

**Problem**: The line used `d.orders * -100`, converting all values to negative.

**Effect**: The chart showed negative values.

**Solution**: Use positive values:

```typescript
// Before:
data: results.map((d) => d.orders * -100),

// After:
data: results.map((d) => d.orders),
```

### Bug 3: PieChart.tsx - Insufficient colors

**Location**: `src/components/PieChart.tsx`

**Problem**: Only 3 colors were defined in `backgroundColor` and `borderColor` arrays, but the dataset has 4 categories: breakfast, lunch, earlyDinner, lateDinner.

**Effect**: The last category (lateDinner) didn't have a color, causing rendering issues.

**Solution**: Add a fourth color:

```typescript
// Before:
backgroundColor: [
    'rgba(255,  99, 132, 0.75)',
    'rgba(255, 159,  64, 0.75)',
    'rgba( 75, 192, 192, 0.75)',
],
borderColor: [
    'rgba(255,  99, 132, 1)',
    'rgba(255, 159,  64, 1)',
    'rgba( 75, 192, 192, 1)',
]

// After:
backgroundColor: [
    'rgba(255,  99, 132, 0.75)',
    'rgba(255, 159,  64, 0.75)',
    'rgba( 75, 192, 192, 0.75)',
    'rgba(153, 102, 255, 0.75)',
],
borderColor: [
    'rgba(255,  99, 132, 1)',
    'rgba(255, 159,  64, 1)',
    'rgba( 75, 192, 192, 1)',
    'rgba(153, 102, 255, 1)',
]
```

## Extend with a feature (40 min)

- Once you have identified and fixed the bugs, please add a simple browser select (no need to style it) for “Seatings” that includes options for breakfast, lunch, first dinner, and second dinner.
- Once the select is there, wire up any necessary events/listeners so that making a selection filters the bar chart, showing only data for that particular seating. You don’t need to filter any of the other charts.
- Write a brief explanation on how you implemented the feature

### Implementation Details

The feature was implemented by adding a state variable `selectedSeating` to track the user's selection. When a seating option is chosen, the `filteredData` array is updated to show only the selected seating with its actual values, while all other seatings are set to 0. This approach ensures that the bar chart displays the correct data for the selected seating without affecting the other charts.

## Written reflection (10 min)

Once you've completed the tasks above, write a couple of paragraphs explaining one thing about the application you might do differently, improve, fix, or otherwise change.

### What I would improve

One thing I would improve about this application is the data filtering mechanism. Currently, the filtering is done in the parent component (`App.tsx`) by creating a new filtered dataset. A more scalable approach would be to implement a centralized data filtering system that can handle multiple filters simultaneously and is more performant for larger datasets. This would also make the code more maintainable and reusable across different components.

## Submission Details:

- Push your fixes and feature to the GitHub repo we've created for you via a new branch. Update the README.md with your explanations for each bug fix and the feature addition.
- When you're ready, send the repo link to [steve@embeddable.com](mailto:steve@embeddable.com) along with a link to your fully deployed app within 3 working days.
- Wishing you the very best of luck for this step - you’ve done a great job so far and we really appreciate all the time, effort and energy! 👏🏻
- Note: The Deep Dive is contingent on your submission meeting our technical bar. We'll review and let you know within 2-3 working days.
