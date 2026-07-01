import os
import time
import pandas as pd
import re
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager
from datetime import datetime
from urllib.parse import urlparse

# Ensure 'scraped_files' folder exists
SCRAPED_FILES_FOLDER = "scraped_files"
os.makedirs(SCRAPED_FILES_FOLDER, exist_ok=True)

def extract_product_info(url):
    """Extracts product ID and product name from the URL."""
    parsed_url = urlparse(url)
    
    # Example for Flipkart: https://www.flipkart.com/product-name/p/ITEMID
    path_parts = parsed_url.path.strip('/').split('/')
    
    # Extract product ID and name
    prod_id = path_parts[-1] if len(path_parts) > 1 else "UnknownID"
    if len(path_parts) > 2 and path_parts[-2] == "product-reviews":
        prod_name = path_parts[-3].replace("-", " ")
    else:
        prod_name = path_parts[-2].replace("-", " ") if len(path_parts) > 2 else "Unknown Product"
    
    return prod_id, prod_name

def scrape_reviews(url, max_pages=2):
    """
    Scrapes reviews and ratings from a given product URL and saves them to a CSV file.

    Args:
        url (str): Product URL.
        max_pages (int): Maximum number of review pages to scrape.

    Returns:
        tuple: (Product ID, Product Name, CSV File Path, DataFrame with reviews & ratings)
    """
    chrome_options = Options()
    chrome_options.add_argument("--headless")
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--disable-dev-shm-usage")

    driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=chrome_options)

    try:
        driver.get(url)
        time.sleep(5)  # Wait for page to load

        reviews, ratings = [], []
        prod_id, prod_name = extract_product_info(url)

        page_count = 0

        review_card_selectors = [
            "div.css-g5y9jx",
            "div.fWi7J_",
            "div.yiQOTv",
            "div.asbjxx",
        ]

        def parse_rating(text):
            match = re.search(r"\b([1-5](?:\.\d)?)\b", text)
            return float(match.group(1)) if match else None

        while page_count < max_pages:
            page_count += 1

            cards = []
            for selector in review_card_selectors:
                cards = driver.find_elements(By.CSS_SELECTOR, selector)
                if cards:
                    break

            for card in cards:
                card_text = card.text.strip()
                if not card_text:
                    continue

                card_text = "\n".join([line.strip() for line in card_text.splitlines() if line.strip()])

                if "Verified Purchase" not in card_text or "Review for:" not in card_text:
                    continue

                if not re.match(r"^\d(?:\.\d)?\s*•", card_text):
                    continue

                lines = [line.strip() for line in card_text.splitlines() if line.strip()]
                if not lines:
                    continue

                rating = None
                review_text = None
                capture_review_body = False

                for line in lines:
                    if rating is None:
                        rating = parse_rating(line)
                        continue

                    if line.startswith("Review for:"):
                        capture_review_body = True
                        continue

                    if capture_review_body and review_text is None and line not in {"Verified Purchase", "Helpful", "Helpful for"}:
                        review_text = line
                        break

                if review_text is None:
                    for line in lines:
                        if line not in {str(rating), "•", "Verified Purchase"} and not line.startswith("Review for:"):
                            review_text = line
                            break

                if review_text:
                    reviews.append(review_text)
                    ratings.append(rating if rating is not None else 0)

            print(f"Scraper matched {len(reviews)} reviews on page {page_count}")

            # Try to click "Next" button
            try:
                next_button = driver.find_element(By.CSS_SELECTOR, "a._9QVEpD, a.WgMvJe, .WgMvJe")
                driver.execute_script("arguments[0].click();", next_button)
                time.sleep(5)
            except:
                break  # No next page

        # Ensure equal length of reviews and ratings
        if len(reviews) > len(ratings):
            ratings.extend([0] * (len(reviews) - len(ratings)))

        if not reviews:
            return None, None, None, "No reviews were found with the current scraper selectors. The URL may not be a supported product page."

        df = pd.DataFrame({
            "prod_id": [prod_id] * len(reviews),
            "prod_name": [prod_name] * len(reviews),
            "customer_review": reviews,
            "customer_rating": ratings
        })

        # Save DataFrame to CSV file
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"{prod_name.replace(' ', '_')}_{timestamp}.csv"
        file_path = os.path.join(SCRAPED_FILES_FOLDER, filename)
        df.to_csv(file_path, index=False)

        return prod_id, prod_name, file_path, df

    except Exception as e:
        return None, None, None, str(e)  # Return error message if scraping fails

    finally:
        driver.quit()

