import os

components_dir = r"d:\Project\Portfolio\AayushBarik\src\components"

for filename in os.listdir(components_dir):
    if filename.endswith(".jsx"):
        filepath = os.path.join(components_dir, filename)
        with open(filepath, "r", encoding="utf-8") as f:
            content = f.read()
            
        if "w-[240px] h-[45px]" in content:
            new_content = content.replace("w-[240px] h-[45px]", "w-[220px] h-[38px]")
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(new_content)
            print(f"Updated {filename}")
