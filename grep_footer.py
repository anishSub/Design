with open("src/pages/Home.tsx", "r") as f:
    lines = f.readlines()
    for i, line in enumerate(lines):
        if "share" in line or "forum" in line:
            start = max(0, i - 2)
            end = min(len(lines), i + 3)
            for j in range(start, end):
                print(f"{j+1}: {lines[j].rstrip()}")
            print("---")
