import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import faqDefault from '../data/faq.json'
import synonymsDefault from '../data/synonyms.json'

const AppContext = createContext(null)

const initialPosts = [
  {
    id: 1,
    title: 'What Is Shariah-Compliant Investing?',
    slug: 'what-is-shariah-compliant-investing',
    date: '2025-12-01',
    excerpt: 'Principles, screening, and why it matters for ethical portfolios.',
    tags: ['Shariah', 'Basics'],
    image: '/images-blog/Shariah-compliant investing.png',
    contentHtml: `
      <p>Shariah-compliant investing is a way of investing that follows Islamic law (Shariah). It focuses on earning returns in a manner considered ethical and permissible (halal) in Islam, while avoiding prohibited (haram) activities.</p>

      <h2>Core Principles of Shariah-Compliant Investing</h2>
      <h3>1. No Interest (Riba)</h3>
      <p>Earning or paying interest is forbidden. This means no conventional bonds and no interest-based loans or savings accounts. Instead, investments use profit-sharing or asset-backed structures.</p>

      <h3>2. Avoid Prohibited Industries</h3>
      <p>Investments must not involve businesses that deal significantly in:</p>
      <ul>
        <li>Alcohol</li>
        <li>Gambling</li>
        <li>Pork products</li>
        <li>Tobacco</li>
        <li>Adult entertainment</li>
        <li>Conventional banking or insurance</li>
        <li>Weapons (often debated, but commonly excluded)</li>
      </ul>

      <h3>3. Risk Sharing, Not Guaranteed Returns</h3>
      <p>Investors share in profits and losses. Guaranteed or fixed returns without risk are not allowed.</p>

      <h3>4. Real Assets &amp; Economic Activity</h3>
      <p>Investments should be linked to tangible assets or services and avoid excessive speculation or uncertainty (gharar).</p>

      <h3>5. Ethical and Social Responsibility</h3>
      <p>Emphasis on fairness, transparency, and social good. Exploitation and deception are prohibited.</p>

      <h2>Common Shariah-Compliant Investment Types</h2>
      <ul>
        <li>Stocks of companies that pass Shariah screening</li>
        <li>Sukuk (Islamic bonds) – asset-backed, profit-sharing instruments</li>
        <li>Islamic mutual funds &amp; ETFs</li>
        <li>Real estate</li>
        <li>Commodities (with certain rules)</li>
        <li>Private equity &amp; venture capital (structured appropriately)</li>
      </ul>

      <h2>Shariah Screening of Stocks</h2>
      <p>A company must pass business activity screening (what it does) and financial ratio screening, such as:</p>
      <ul>
        <li>Low debt (interest-based debt usually &lt;30–33%)</li>
        <li>Limited interest income</li>
        <li>Acceptable liquidity ratios</li>
      </ul>
      <p>(Exact thresholds can vary by Shariah board.)</p>

      <h2>How It Differs from Conventional Investing</h2>
      <ul>
        <li><strong>Interest allowed</strong> vs <strong>Interest prohibited</strong></li>
        <li><strong>Speculation common</strong> vs <strong>Excessive speculation prohibited</strong></li>
        <li><strong>Ethics optional</strong> vs <strong>Ethics mandatory</strong></li>
        <li><strong>Debt-based finance</strong> vs <strong>Asset-based finance</strong></li>
      </ul>

      <h2>Who Uses Shariah-Compliant Investing?</h2>
      <ul>
        <li>Muslims seeking faith-aligned investments</li>
        <li>Non-Muslims interested in ethical, ESG-style, or risk-averse investing</li>
      </ul>
    `,
  },
  {
    id: 2,
    title: 'Understanding Sukuk vs Conventional Bonds',
    slug: 'sukuk-vs-bonds',
    date: '2025-12-05',
    excerpt: 'How asset-backed sukuk differ from interest-bearing bonds.',
    tags: ['Sukuk', 'Income'],
    image: '/images/Difference between sukuk and conventional bonds.png',
    contentHtml: `
      <h2>What Are Conventional Bonds?</h2>
      <p>A conventional bond is essentially a loan:</p>
      <ul>
        <li>You lend money to a government or company</li>
        <li>They promise to pay you interest (coupon payments) at set intervals</li>
        <li>At maturity, you get back your principal</li>
      </ul>
      <p><strong>Key idea:</strong> Fixed interest + debt obligation</p>

      <h2>What Is Sukuk?</h2>
      <p>Sukuk (often called Islamic bonds) are Shariah-compliant investment certificates, but they are not debt instruments in the traditional sense.</p>
      <p>Instead:</p>
      <ul>
        <li>Investors own a share of an underlying asset, project, or business</li>
        <li>Returns come from profits or asset usage, not interest</li>
        <li>Risk and reward are shared</li>
      </ul>
      <p><strong>Key idea:</strong> Asset ownership + profit sharing</p>

      <h2>Key Differences at a Glance</h2>
      <table>
        <thead>
          <tr><th>Feature</th><th>Sukuk</th><th>Conventional Bonds</th></tr>
        </thead>
        <tbody>
          <tr><td>Nature</td><td>Ownership in assets/projects</td><td>Debt (loan)</td></tr>
          <tr><td>Returns</td><td>Profit or rental income</td><td>Interest (fixed or floating)</td></tr>
          <tr><td>Shariah-compliant</td><td>Yes</td><td>No</td></tr>
          <tr><td>Asset backing</td><td>Required</td><td>Not required</td></tr>
          <tr><td>Risk sharing</td><td>Yes</td><td>Limited</td></tr>
          <tr><td>Principal guarantee</td><td>Not guaranteed (in theory)</td><td>Guaranteed</td></tr>
          <tr><td>Use of funds</td><td>Must be halal</td><td>No restrictions</td></tr>
        </tbody>
      </table>

      <h2>How Returns Are Generated</h2>
      <h3>Sukuk</h3>
      <p>Income comes from:</p>
      <ul>
        <li>Lease payments (e.g., Sukuk al-Ijara)</li>
        <li>Profit from business ventures (e.g., Sukuk al-Mudarabah)</li>
        <li>Payments depend on asset performance</li>
      </ul>

      <h3>Conventional Bonds</h3>
      <p>Income comes from:</p>
      <ul>
        <li>Interest payments</li>
        <li>Payments are owed regardless of issuer performance (unless they default)</li>
      </ul>

      <h2>Common Types of Sukuk</h2>
      <ul>
        <li>Ijara Sukuk – leasing assets</li>
        <li>Murabaha Sukuk – cost-plus sale structures</li>
        <li>Musharakah Sukuk – joint ventures</li>
        <li>Mudarabah Sukuk – profit-sharing partnerships</li>
      </ul>

      <h2>Risk &amp; Return Differences</h2>
      <p><strong>Sukuk investors may face:</strong></p>
      <ul>
        <li>Asset risk</li>
        <li>Business risk</li>
      </ul>
      <p><strong>Bondholders mainly face:</strong></p>
      <ul>
        <li>Credit/default risk</li>
        <li>Interest rate risk</li>
      </ul>

      <h2>Why Sukuk Are Used</h2>
      <ul>
        <li>Provide Shariah-compliant financing</li>
        <li>Encourage real economic activity</li>
        <li>Appeal to ethical and ESG-focused investors</li>
      </ul>

      <h2>Simple Example</h2>
      <p><strong>Conventional Bond:</strong><br />
      You lend $1,000 to a company → receive 5% interest annually → get $1,000 back at maturity</p>
      <p><strong>Sukuk:</strong><br />
      You invest $1,000 → own part of a building → receive rental income → sell your share at maturity</p>
    `,
  },
  {
    id: 3,
    title: 'Purification and Zakat Considerations',
    slug: 'purification-and-zakat',
    date: '2025-12-10',
    excerpt: 'How purification works and key points for Zakat on investments.',
    tags: ['Zakat', 'Purification'],
    image: '/images/Zakat donation.png',
    contentHtml: `
      <h2>1. What Is Purification (Tathir)?</h2>
      <p>Purification means donating the non-permissible (haram) portion of income that may unintentionally come from a Shariah-compliant investment.</p>
      <p>This happens because:</p>
      <ul>
        <li>Even halal companies may earn small amounts of interest income</li>
        <li>Shariah allows investing only if that portion is cleansed</li>
      </ul>
      <p><strong>Note:</strong> Purification applies to income, not the investment itself.</p>

      <h3>When Purification Is Required</h3>
      <p>You usually need purification if you earn:</p>
      <ul>
        <li>Dividends from Shariah-compliant stocks</li>
        <li>Income from Islamic mutual funds / ETFs</li>
        <li>Sukuk distributions (in rare cases where non-halal income exists)</li>
      </ul>
      <p>You do not purify:</p>
      <ul>
        <li>Capital gains from selling shares (most scholars say no purification needed)</li>
        <li>Fully halal income with zero impermissible sources</li>
      </ul>

      <h3>How Purification Works (Simple)</h3>
      <ol>
        <li>Identify the non-halal income percentage (often provided by Shariah-compliant funds, Islamic finance apps, or stock screening services)</li>
        <li>Multiply that percentage by the dividend received</li>
        <li>Donate that amount to charity (no reward is expected; it’s cleansing, not sadaqah)</li>
      </ol>
      <p><strong>Example:</strong><br />
      Dividend received: $100<br />
      Non-halal income ratio: 3%<br />
      Amount to purify: $3</p>

      <h3>Where Does the Purified Money Go?</h3>
      <p>Given to charity. It cannot be used for personal benefit or for building mosques (according to many scholars).</p>
      <p>Often used for:</p>
      <ul>
        <li>Helping the poor</li>
        <li>Public welfare causes</li>
      </ul>

      <h2>2. What Is Zakat?</h2>
      <p>Zakat is an obligatory annual charity on eligible wealth once it reaches the nisab (minimum threshold) and is held for one lunar year. The zakat rate is usually 2.5%.</p>

      <h2>Zakat on Different Investments</h2>
      <h3>1. Stocks</h3>
      <p>Zakat treatment depends on your intention:</p>
      <h4>A. Long-Term Investor (Dividends focus)</h4>
      <p>Zakat on dividends received plus the cash portion of shares (if known). Often simplified as:</p>
      <ul>
        <li>2.5% on market value, or</li>
        <li>2.5% on zakatable assets only (if data available)</li>
      </ul>
      <h4>B. Trader (Buying &amp; Selling)</h4>
      <p>Zakat on full market value of shares at 2.5%.</p>

      <h3>2. Islamic Mutual Funds / ETFs</h3>
      <ul>
        <li>Many funds provide Zakat reports</li>
        <li>If not, a common approach is 2.5% of market value</li>
        <li>Purification is usually calculated for you</li>
      </ul>

      <h3>3. Sukuk</h3>
      <p>Zakat depends on structure:</p>
      <ul>
        <li>Asset-based / trading Sukuk → Zakat on market value</li>
        <li>Income-focused Sukuk → Zakat on income + zakatable assets</li>
      </ul>
      <p>Many scholars simplify to 2.5% of current value.</p>

      <h3>4. Cash &amp; Islamic Savings</h3>
      <p>Zakat: 2.5% of balance after one lunar year.</p>

      <h2>Key Difference: Purification vs Zakat</h2>
      <table>
        <thead>
          <tr><th>Aspect</th><th>Purification</th><th>Zakat</th></tr>
        </thead>
        <tbody>
          <tr><td>Obligation</td><td>Required to cleanse income</td><td>Religious obligation</td></tr>
          <tr><td>Rate</td><td>Varies</td><td>Fixed (2.5%)</td></tr>
          <tr><td>Applies to</td><td>Non-halal income</td><td>Eligible wealth</td></tr>
          <tr><td>Reward</td><td>No (cleansing)</td><td>Yes (ibadah)</td></tr>
        </tbody>
      </table>

      <h2>Common Mistakes to Avoid</h2>
      <ul>
        <li>Thinking purification replaces zakat (it doesn’t)</li>
        <li>Paying zakat on interest income (interest should be purified, not zakated)</li>
        <li>Ignoring zakat on investments</li>
        <li>Mixing purified money with personal funds</li>
      </ul>

      <h2>Helpful Tip for Investors</h2>
      <p>Many Muslims:</p>
      <ul>
        <li>Use Islamic finance apps</li>
        <li>Follow annual Zakat calculators</li>
        <li>Choose funds that publish purification &amp; zakat data</li>
      </ul>
      <p>This makes compliance much easier and stress-free.</p>
    `,
  },
  {
    id: 4,
    title: 'Screening Methodology and Ratios',
    slug: 'screening-methodology-and-ratios',
    date: '2025-12-15',
    excerpt: 'An overview of common industry screens and financial thresholds.',
    tags: ['Screening', 'Methodology'],
    image: '/images-blog/Shariah.png',
    contentHtml: `
      <h2>1. What Is Shariah Screening?</h2>
      <p>Shariah screening is the process of checking whether a company’s business activities and financial structure comply with Islamic principles.</p>
      <p>It has two main stages:</p>
      <ul>
        <li>Business (Sector) Screening</li>
        <li>Financial Ratio Screening</li>
      </ul>
      <p>A stock must pass both to be considered Shariah-compliant.</p>

      <h2>2. Business (Sector) Screening</h2>
      <p>The company’s core activity must be halal.</p>
      <h3>Commonly Excluded Activities</h3>
      <p>A company is excluded if it has significant involvement in:</p>
      <ul>
        <li>Conventional banking or insurance</li>
        <li>Alcohol production or sales</li>
        <li>Gambling</li>
        <li>Pork-related products</li>
        <li>Tobacco</li>
        <li>Adult entertainment</li>
        <li>Interest-based lending</li>
        <li>Weapons (varies by scholar)</li>
      </ul>
      <p>If a company earns minor incidental income from non-halal sources, it may still pass — subject to purification.</p>

      <h2>3. Financial Screening Ratios</h2>
      <p>Because modern companies use some conventional finance, Shariah allows limited tolerance using ratios.</p>
      <p><em>Exact thresholds differ slightly by Shariah boards (AAOIFI, MSCI, Dow Jones Islamic, etc.), but the following are the most widely used.</em></p>

      <h2>4. Key Shariah Financial Ratios</h2>
      <h3>1️⃣ Debt Ratio (Interest-Based Debt)</h3>
      <p><strong>Purpose:</strong> Limit reliance on interest-based borrowing.</p>
      <p><strong>Formula:</strong><br />Interest-bearing debt ÷ Market capitalization</p>
      <p><strong>Threshold:</strong> ✔️ ≤ 30%–33%</p>

      <h3>2️⃣ Interest Income Ratio</h3>
      <p><strong>Purpose:</strong> Limit income earned from interest.</p>
      <p><strong>Formula:</strong><br />Interest income ÷ Total revenue</p>
      <p><strong>Threshold:</strong> ✔️ ≤ 5% (that portion must be purified)</p>

      <h3>3️⃣ Liquidity Ratio (Cash &amp; Receivables)</h3>
      <p><strong>Purpose:</strong> Ensure shares represent real business assets, not just money.</p>
      <p><strong>Formula:</strong><br />(Cash + Receivables) ÷ Market capitalization</p>
      <p><strong>Threshold:</strong> ✔️ ≤ 49%</p>

      <h3>4️⃣ Non-Permissible Income Ratio</h3>
      <p>Sometimes combined with interest income.</p>
      <p><strong>Threshold:</strong> ✔️ ≤ 5%</p>

      <h2>5. Why Market Capitalization Is Used</h2>
      <ul>
        <li>It reflects current market value</li>
        <li>It is harder to manipulate</li>
        <li>It aligns with investor perspective</li>
      </ul>
      <p>(Some scholars allow total assets instead.)</p>

      <h2>6. Summary Table</h2>
      <table>
        <thead>
          <tr><th>Ratio</th><th>Purpose</th><th>Common Threshold</th></tr>
        </thead>
        <tbody>
          <tr><td>Interest-based debt</td><td>Limit riba exposure</td><td>≤ 30–33%</td></tr>
          <tr><td>Interest income</td><td>Limit haram income</td><td>≤ 5%</td></tr>
          <tr><td>Cash &amp; receivables</td><td>Ensure asset backing</td><td>≤ 49%</td></tr>
          <tr><td>Non-halal income</td><td>Purification check</td><td>≤ 5%</td></tr>
        </tbody>
      </table>

      <h2>7. Who Sets These Standards?</h2>
      <p>Common Shariah authorities and index providers:</p>
      <ul>
        <li>AAOIFI</li>
        <li>Dow Jones Islamic Market Index</li>
        <li>MSCI Islamic Index</li>
        <li>FTSE Shariah Index</li>
      </ul>
      <p>Each has a Shariah supervisory board of scholars.</p>

      <h2>8. Important Notes</h2>
      <ul>
        <li>Passing ratios does not mean the company is “perfectly halal”</li>
        <li>Ratios allow practical participation in modern markets</li>
        <li>Investors must still purify non-halal income and pay Zakat where applicable</li>
      </ul>

      <h2>9. Simple Example</h2>
      <p>A company has:</p>
      <ul>
        <li>Market cap: $1 billion</li>
        <li>Interest-based debt: $200 million → 20% ✔️</li>
        <li>Interest income: $20 million of $600 million revenue → 3.3% ✔️</li>
        <li>Cash &amp; receivables: $400 million → 40% ✔️</li>
      </ul>
      <p>✅ Stock passes Shariah screening</p>

      <h2>Bottom Line</h2>
      <p>Shariah screening balances religious principles with economic reality. Ratios act as upper limits, not targets. Always rely on trusted Shariah screening services when possible.</p>
    `,
  },
  {
    id: 5,
    title: 'AAOIFI vs MSCI vs DJIM: Screening Differences',
    slug: 'aaoifi-vs-msci-vs-djim',
    date: '2025-12-18',
    excerpt: 'Key differences in business screens and financial ratio thresholds across popular standards.',
    tags: ['Screening', 'Standards'],
    image: '/images-blog/AAOIFI vs MSCI vs DJIM Screening Differences.png',
    contentHtml: `
      <h2>1. AAOIFI (Accounting and Auditing Organization for Islamic Financial Institutions)</h2>

      <h3>Nature</h3>
      <ul>
        <li>Scholarly Shariah standard-setter</li>
        <li>Used mainly by Shariah boards, scholars, and Islamic banks</li>
        <li>Most conservative of the three</li>
      </ul>

      <h3>Business (Sector) Screening</h3>
      <p>❌ Excludes companies involved in:</p>
      <ul>
        <li>Interest-based finance (banks, insurers)</li>
        <li>Alcohol, pork, gambling</li>
        <li>Conventional entertainment</li>
        <li>Tobacco</li>
        <li>Weapons (often excluded by scholars applying AAOIFI)</li>
      </ul>

      <h3>Financial Ratio Screens</h3>
      <p>AAOIFI uses <strong>balance-sheet-based</strong> ratios (not market cap):</p>
      <table>
        <thead>
          <tr><th>Ratio</th><th>AAOIFI Threshold</th></tr>
        </thead>
        <tbody>
          <tr><td>Interest-bearing debt / total assets</td><td>≤ 30%</td></tr>
          <tr><td>Non-compliant income</td><td>≤ 5%</td></tr>
          <tr><td>Interest-based investments / total assets</td><td>≤ 30%</td></tr>
        </tbody>
      </table>

      <h3>Key Characteristics</h3>
      <ul>
        <li>Uses total assets, not market value</li>
        <li>No tolerance for speculative interpretation</li>
        <li>Often considered the gold standard for strict compliance</li>
      </ul>
      <p>✅ <strong>Strictest</strong> &nbsp; ❌ <strong>Least flexible</strong> for equity screening</p>

      <h2>2. MSCI Islamic Index</h2>

      <h3>Nature</h3>
      <ul>
        <li>Index provider for Islamic ETFs &amp; funds</li>
        <li>Moderately conservative</li>
        <li>Designed for global investability</li>
      </ul>

      <h3>Business Screening</h3>
      <p>❌ Excludes:</p>
      <ul>
        <li>Conventional finance</li>
        <li>Alcohol, pork, gambling</li>
        <li>Adult entertainment</li>
        <li>Tobacco</li>
        <li>Weapons (controversial weapons fully excluded)</li>
      </ul>

      <h3>Financial Ratio Screens</h3>
      <p>Uses <strong>market capitalization</strong> (more flexible):</p>
      <table>
        <thead>
          <tr><th>Ratio</th><th>MSCI Threshold</th></tr>
        </thead>
        <tbody>
          <tr><td>Total debt / market cap</td><td>≤ 33.33%</td></tr>
          <tr><td>Cash + interest-bearing securities / market cap</td><td>≤ 33.33%</td></tr>
          <tr><td>Receivables / market cap</td><td>≤ 33.33%</td></tr>
          <tr><td>Non-compliant income</td><td>≤ 5%</td></tr>
        </tbody>
      </table>

      <h3>Key Characteristics</h3>
      <ul>
        <li>Market cap adjusts dynamically</li>
        <li>More companies pass during bull markets</li>
        <li>Widely used by Islamic ETFs</li>
      </ul>
      <p>✅ <strong>Balanced</strong> &nbsp; ⚠️ Slightly more lenient than AAOIFI</p>

      <h2>3. DJIM (Dow Jones Islamic Market)</h2>

      <h3>Nature</h3>
      <ul>
        <li>One of the oldest Islamic index providers</li>
        <li>Very popular with institutional investors</li>
        <li>Slightly more lenient than MSCI in practice</li>
      </ul>

      <h3>Business Screening</h3>
      <p>Similar to MSCI: ❌ Excludes finance, alcohol, pork, gambling, adult entertainment, tobacco, weapons</p>

      <h3>Financial Ratio Screens</h3>
      <p>Also market-cap-based:</p>
      <table>
        <thead>
          <tr><th>Ratio</th><th>DJIM Threshold</th></tr>
        </thead>
        <tbody>
          <tr><td>Total debt / market cap (36-month avg)</td><td>≤ 33%</td></tr>
          <tr><td>Cash + interest-bearing securities / market cap</td><td>≤ 33%</td></tr>
          <tr><td>Receivables / market cap</td><td>≤ 33%</td></tr>
          <tr><td>Non-compliant income</td><td>≤ 5%</td></tr>
        </tbody>
      </table>

      <h3>Key Characteristics</h3>
      <ul>
        <li>Uses 36-month average market cap (smoother)</li>
        <li>Slightly more permissive during volatility</li>
        <li>Very common in global Islamic funds</li>
      </ul>
      <p>✅ <strong>Most investable</strong> &nbsp; ❌ <strong>Least strict</strong></p>

      <h2>Quick Comparison Table</h2>
      <table>
        <thead>
          <tr><th>Feature</th><th>AAOIFI</th><th>MSCI Islamic</th><th>DJIM</th></tr>
        </thead>
        <tbody>
          <tr><td>Primary purpose</td><td>Shariah standard</td><td>Investable index</td><td>Investable index</td></tr>
          <tr><td>Strictness</td><td>Highest</td><td>High</td><td>Moderate</td></tr>
          <tr><td>Financial base</td><td>Total assets</td><td>Market cap</td><td>Avg market cap</td></tr>
          <tr><td>Debt threshold</td><td>30%</td><td>33.33%</td><td>33%</td></tr>
          <tr><td>Income tolerance</td><td>5%</td><td>5%</td><td>5%</td></tr>
          <tr><td>Common in ETFs</td><td>No</td><td>Yes</td><td>Yes</td></tr>
        </tbody>
      </table>

      <h2>Bottom Line</h2>
      <ul>
        <li><strong>AAOIFI</strong> → Best for strict personal or scholarly compliance</li>
        <li><strong>MSCI Islamic</strong> → Best balance of Shariah + diversification</li>
        <li><strong>DJIM</strong> → Best for broad market exposure</li>
      </ul>
    `,
  },
  {
    id: 6,
    title: 'Beginner’s Guide to Halal ETFs',
    slug: 'beginners-guide-to-halal-etfs',
    date: '2025-12-20',
    excerpt: 'What halal ETFs are, how they are built, and what to watch before investing.',
    tags: ['ETFs', 'Basics'],
    image: '/images-blog/Beginner’s Guide to Halal ETFs.png',
    contentHtml: `
      <h2>1. What Is a Halal ETF?</h2>
      <p>An ETF (Exchange-Traded Fund) is a basket of many stocks that trades like one share.</p>
      <p><strong>A Halal ETF:</strong></p>
      <ul>
        <li>Invests only in Shariah-compliant companies</li>
        <li>Avoids interest (riba), gambling, alcohol, pork, conventional banking, etc.</li>
        <li>Follows a Shariah screening standard (AAOIFI, MSCI Islamic, or DJIM)</li>
        <li>Is usually reviewed by a Shariah board</li>
      </ul>
      <p><em>Think of it as: One investment → many halal companies → lower risk than picking single stocks</em></p>

      <h2>2. How Do Halal ETFs Stay Shariah-Compliant?</h2>
      <p>They use two main screens:</p>
      <h3>A. Business (Industry) Screen</h3>
      <p>Companies are excluded if they earn significant income from:</p>
      <ul>
        <li>Interest-based finance (banks, insurers)</li>
        <li>Alcohol, pork</li>
        <li>Gambling</li>
        <li>Adult entertainment</li>
        <li>Tobacco</li>
        <li>Certain weapons</li>
      </ul>
      <h3>B. Financial Ratio Screen</h3>
      <p>Even halal businesses must pass limits like:</p>
      <ul>
        <li>Debt below ~30–33%</li>
        <li>Interest income below 5%</li>
        <li>Cash &amp; receivables below set thresholds</li>
      </ul>
      <p>If a company fails → it’s removed from the ETF.</p>

      <h2>3. Popular Halal ETFs (Examples)</h2>
      <p>These are well-known globally, not recommendations:</p>
      <h3>🌍 Global / US Equity</h3>
      <ul>
        <li>SPUS – US large-cap halal stocks</li>
        <li>HLAL – US market, stricter screening</li>
        <li>ISDU / ISDW – International developed markets</li>
      </ul>
      <h3>🌐 Emerging Markets</h3>
      <ul>
        <li>ISDE – Emerging market halal stocks</li>
      </ul>
      <h3>🕌 Sukuk (Islamic Bonds)</h3>
      <ul>
        <li>SPSK – US dollar sukuk ETF</li>
      </ul>
      <p><strong>Stocks = growth focused</strong><br /><strong>Sukuk = stability focused</strong></p>

      <h2>4. Halal ETFs vs Halal Stocks</h2>
      <table>
        <thead>
          <tr><th>Feature</th><th>Halal ETF</th><th>Individual Halal Stock</th></tr>
        </thead>
        <tbody>
          <tr><td>Risk</td><td>Lower (diversified)</td><td>Higher</td></tr>
          <tr><td>Time required</td><td>Low</td><td>High</td></tr>
          <tr><td>Knowledge needed</td><td>Beginner</td><td>Intermediate/Advanced</td></tr>
          <tr><td>Volatility</td><td>Smoother</td><td>Can be sharp</td></tr>
        </tbody>
      </table>
      <p>👉 <strong>Most beginners start with ETFs</strong></p>

      <h2>5. What About Dividends &amp; Purification?</h2>
      <p>Even halal ETFs may earn tiny amounts of non-halal income (e.g., bank interest).</p>
      <p>To fix this:</p>
      <ul>
        <li>ETFs calculate a purification amount</li>
        <li>Investors are expected to donate that portion to charity</li>
        <li>Many ETF providers publish purification ratios</li>
      </ul>
      <p>This is normal and accepted in Islamic finance.</p>

      <h2>6. Common Beginner Mistakes to Avoid</h2>
      <ul>
        <li>❌ Assuming “ESG = Halal” (not true)</li>
        <li>❌ Ignoring the Shariah standard used</li>
        <li>❌ Chasing short-term gains</li>
        <li>❌ Forgetting purification</li>
        <li>❌ Putting all money into one ETF</li>
      </ul>

      <h2>7. Is Investing Halal in Islam?</h2>
      <p>Most contemporary scholars agree:</p>
      <ul>
        <li>✅ Long-term investing in halal companies is permissible</li>
        <li>❌ Speculation, gambling-style trading, and leverage are not</li>
      </ul>
      <p><strong>Intent matters:</strong><br />Investing = ownership &amp; growth<br />Gambling = chance &amp; zero-sum</p>

      <h2>8. Simple Beginner Framework (Education Only)</h2>
      <p>A common learning approach:</p>
      <ul>
        <li>Understand what the ETF holds</li>
        <li>Check Shariah certification</li>
        <li>Prefer broad, diversified ETFs</li>
        <li>Think long term, not quick profits</li>
      </ul>
      <p>If you’re under 18, investing is usually done with a parent/guardian, and learning comes first.</p>

      <h2>Key Takeaway</h2>
      <p>Halal ETFs are one of the easiest and safest ways to start halal investing, especially for beginners, because they combine <strong>Shariah screening</strong>, <strong>Diversification</strong>, and <strong>Professional oversight</strong>.</p>
    `,
  },
  {
    id: 7,
    title: 'Sukuk Strategies for Income',
    slug: 'sukuk-income-strategies',
    date: '2025-12-22',
    excerpt: 'Using sukuk for steady income: laddering, duration, quality, and risk control.',
    tags: ['Sukuk', 'Income'],
    image: '/images-blog/Sukuk Strategies for Income.png',
    contentHtml: `
      <h2>1. What Are Sukuk (Quick Refresher)</h2>
      <ul>
        <li>Often called Islamic bonds, but technically they are ownership shares in assets or projects</li>
        <li>Income comes from rent, profit, or service fees</li>
        <li>No interest (riba) involved</li>
      </ul>
      <p><em>Think of sukuk income as: Earning from real economic activity, not lending money for interest</em></p>

      <h2>2. Why Use Sukuk for Income?</h2>
      <ul>
        <li>Generate steady, predictable income</li>
        <li>Reduce overall portfolio volatility</li>
        <li>Preserve capital better than stocks (in many cases)</li>
      </ul>
      <p>They are especially useful when:</p>
      <ul>
        <li>You want regular cash flow</li>
        <li>You are risk-averse</li>
        <li>You want balance alongside halal equities</li>
      </ul>

      <h2>3. Core Sukuk Income Strategies</h2>
      <h3>Strategy 1: Buy &amp; Hold for Regular Income</h3>
      <p>Most common and simplest</p>
      <p><strong>How it works:</strong></p>
      <ul>
        <li>Hold sukuk (or a sukuk ETF)</li>
        <li>Receive periodic distributions (monthly or quarterly)</li>
        <li>Reinvest or save the income</li>
      </ul>
      <p><strong>Best for:</strong> Beginners, long-term planners, anyone who wants stability</p>
      <p>🟢 Low effort &nbsp; 🟢 Predictable &nbsp; 🔴 Lower growth than stocks</p>

      <h3>Strategy 2: Sukuk ETFs for Diversified Income</h3>
      <p>Instead of buying individual sukuk, many people use sukuk ETFs.</p>
      <p><strong>Benefits:</strong></p>
      <ul>
        <li>Exposure to many issuers (governments &amp; companies)</li>
        <li>Professional management</li>
        <li>Easier access</li>
      </ul>
      <p><strong>Typical income sources inside ETFs:</strong> Ijara (leasing), Murabaha (trade-based profit), Wakala (agency structures)</p>
      <p><em>Example role:</em> “This part of my portfolio is for income, not growth.”</p>

      <h3>Strategy 3: Income + Capital Preservation</h3>
      <p>Sukuk are often used as a defensive allocation.</p>
      <p><strong>How:</strong> Pair sukuk with halal equity ETFs; sukuk income cushions stock market swings</p>
      <p><em>Example (conceptual):</em> 70% halal equities (growth) + 30% sukuk (income &amp; stability)</p>
      <p>This is about balance, not maximizing returns.</p>

      <h3>Strategy 4: Reinvest Sukuk Income (Compounding)</h3>
      <p>Instead of spending distributions:</p>
      <ul>
        <li>Reinvest sukuk income</li>
        <li>Increase future payouts over time</li>
      </ul>
      <p>This strategy builds wealth slowly, works best over long periods, and is suitable for students and young investors learning patience.</p>

      <h2>4. Key Risks to Understand (Important)</h2>
      <p>Even though sukuk are lower risk than stocks, they are not risk-free.</p>
      <h3>Main Risks</h3>
      <ul>
        <li>Credit risk – issuer may struggle</li>
        <li>Market risk – prices can move</li>
        <li>Currency risk – if sukuk are in foreign currencies</li>
        <li>Rate environment – global conditions affect prices</li>
      </ul>
      <h3>Good practice</h3>
      <ul>
        <li>Prefer diversified sukuk funds</li>
        <li>Avoid chasing the highest yield</li>
      </ul>

      <h2>5. Sukuk vs Dividend Stocks (Income Comparison)</h2>
      <table>
        <thead>
          <tr><th>Feature</th><th>Sukuk</th><th>Halal Dividend Stocks</th></tr>
        </thead>
        <tbody>
          <tr><td>Income stability</td><td>High</td><td>Medium</td></tr>
          <tr><td>Growth potential</td><td>Low–Medium</td><td>Medium–High</td></tr>
          <tr><td>Volatility</td><td>Low</td><td>Higher</td></tr>
          <tr><td>Role</td><td>Income</td><td>Income + growth</td></tr>
        </tbody>
      </table>
      <p>👉 Many portfolios use both</p>

      <h2>6. Common Mistakes to Avoid</h2>
      <ul>
        <li>❌ Treating sukuk like guaranteed savings</li>
        <li>❌ Chasing high-yield or complex structures</li>
        <li>❌ Ignoring Shariah certification</li>
        <li>❌ Using sukuk for short-term trading</li>
        <li>❌ Forgetting currency exposure</li>
      </ul>

      <h2>7. Who Are Sukuk Best For?</h2>
      <ul>
        <li>Beginners learning halal investing</li>
        <li>Income-focused households</li>
        <li>Long-term planners</li>
        <li>Anyone wanting lower volatility</li>
      </ul>
      <p>If you’re young, sukuk are often used as a learning and stabilizing tool, not the main growth engine.</p>

      <h2>Key Takeaway</h2>
      <p>Sukuk are best used as a steady income and stability tool, not for rapid growth. They work best when combined with halal equities and held with patience.</p>
    `,
  },
  {
    id: 8,
    title: 'Getting Started with Shariah Investing',
    slug: 'getting-started-with-shariah-investing',
    date: '2025-12-24',
    excerpt: 'Accounts, screening basics, simple portfolio steps, and ongoing purification/Zakat.',
    tags: ['Shariah', 'Basics'],
    image: '/images-blog/Getting Started with Shariah Investing.png',
    contentHtml: `
      <h2>1. What Is Shariah-Compliant Investing?</h2>
      <p>Shariah investing means growing wealth in a way that aligns with Islamic principles, including:</p>
      <ul>
        <li>❌ No riba (interest)</li>
        <li>❌ No gharar (excessive uncertainty)</li>
        <li>❌ No maysir (gambling)</li>
        <li>❌ No prohibited industries (alcohol, gambling, conventional banking, etc.)</li>
        <li>✅ Investment tied to real economic activity</li>
      </ul>
      <p>At its core, investing is about ownership, not lending money for interest.</p>

      <h2>2. The Three Pillars of Shariah Investing</h2>
      <h3>1️⃣ Halal Business Activity</h3>
      <p>Only companies with permissible core activities can be invested in.</p>
      <h3>2️⃣ Acceptable Financial Structure</h3>
      <p>Even halal companies must limit:</p>
      <ul>
        <li>Interest-based debt</li>
        <li>Interest income</li>
        <li>Excess cash &amp; receivables</li>
      </ul>
      <p>These limits are set by recognized Shariah screening standards.</p>
      <h3>3️⃣ Ethical Conduct</h3>
      <p>Shariah investing also emphasizes:</p>
      <ul>
        <li>Fairness</li>
        <li>Transparency</li>
        <li>Social responsibility</li>
      </ul>

      <h2>3. Common Shariah Screening Standards (Simple)</h2>
      <ul>
        <li><strong>AAOIFI</strong> → Strict, scholar-driven</li>
        <li><strong>MSCI Islamic</strong> → Balanced, ETF-friendly</li>
        <li><strong>DJIM</strong> → Widely used, most flexible</li>
      </ul>
      <p>All aim for compliance, but with different levels of conservatism.</p>

      <h2>4. Easiest Way to Start: Halal ETFs</h2>
      <ul>
        <li>Are already Shariah-screened</li>
        <li>Offer instant diversification</li>
        <li>Require less time and knowledge</li>
      </ul>
      <p>You buy one fund, and it owns many halal companies.</p>

      <h2>5. Growth vs Income (Know the Difference)</h2>
      <h3>Halal Equities (Stocks / ETFs)</h3>
      <ul>
        <li>Higher growth potential</li>
        <li>More ups and downs</li>
        <li>Best for long-term goals</li>
      </ul>
      <h3>Sukuk (Islamic Fixed-Income)</h3>
      <ul>
        <li>More stable income</li>
        <li>Lower volatility</li>
        <li>Best for balance and cash flow</li>
      </ul>
      <p>Most people use both, in different proportions.</p>

      <h2>6. Step-by-Step Learning Path (Beginner)</h2>
      <ul>
        <li>Step 1: Learn basic terms (stocks, ETFs, sukuk)</li>
        <li>Step 2: Understand what makes an investment halal</li>
        <li>Step 3: Start with diversified halal ETFs</li>
        <li>Step 4: Learn about purification (charity cleansing)</li>
        <li>Step 5: Think long-term, not daily price moves</li>
      </ul>
      <p>If you’re under 18, investing is usually done with a parent or guardian, and learning comes first.</p>

      <h2>7. What Is Purification (Very Important)?</h2>
      <p>Sometimes halal investments earn tiny amounts of non-halal income (like bank interest).</p>
      <p>To remain compliant:</p>
      <ul>
        <li>That portion is calculated</li>
        <li>Investors donate it to charity</li>
        <li>No personal benefit is taken</li>
      </ul>
      <p>This is widely accepted by scholars.</p>

      <h2>8. Common Beginner Mistakes</h2>
      <ul>
        <li>❌ Confusing trading with investing</li>
        <li>❌ Assuming ESG = halal</li>
        <li>❌ Chasing trends or hype</li>
        <li>❌ Ignoring Shariah standards</li>
        <li>❌ Expecting quick results</li>
      </ul>
      <p>Shariah investing rewards patience and discipline.</p>

      <h2>9. Is Investing Halal?</h2>
      <p>Most contemporary scholars agree:</p>
      <ul>
        <li>✅ Long-term investing in halal companies is permissible</li>
        <li>❌ Speculation, leverage, and gambling-like behavior are not</li>
      </ul>
      <p>Your intention and method matter.</p>

      <h2>Key Takeaway</h2>
      <p>Shariah investing is about steady, ethical ownership and long-term growth — not shortcuts. Starting simple, staying patient, and learning continuously is the best path.</p>
    `,
  },
]

const initialServices = [
  {
    id: 1,
    title: 'Shariah-Compliant Equity Portfolios',
    description: 'Global equities screened for compliance with sector and financial ratio filters.',
    features: ['AAOIFI-aligned screening', 'Periodic purification', 'Global diversification'],
    category: 'Growth',
  },
  {
    id: 2,
    title: 'Sukuk & Islamic Income',
    description: 'Access to high-quality sukuk and income strategies without riba.',
    features: ['Asset-backed structures', 'Stable cashflows', 'Low correlation'],
    category: 'Income',
  },
  {
    id: 3,
    title: 'Shariah Screening & Compliance',
    description: 'Screens, monitoring, and ongoing compliance for portfolios and securities.',
    features: ['Sector and financial screens', 'Ongoing supervision', 'Annual reviews'],
    category: 'Advisory',
  },
  {
    id: 4,
    title: 'Purification & Zakat Guidance',
    description: 'Indicative purification amounts and Zakat considerations for supported products.',
    features: ['Purification schedules', 'Zakat notes', 'Investor reports'],
    category: 'Advisory',
  },
  {
    id: 5,
    title: 'Waqf and Legacy Planning',
    description: 'Ethical wealth solutions aligned with Islamic objectives and impact.',
    features: ['Endowment structures', 'Impact objectives', 'Shariah governance'],
    category: 'Planning',
  },
]

// Lightweight FAQ defaults loaded from JSON; editable via Admin
const kbFaqDefaults = faqDefault

function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ')
}

function tokenize(text) {
  const stop = new Set(['the','a','an','and','or','to','of','for','on','in','is','are','with','what','how','do','does'])
  return normalize(text).split(/\s+/).filter((t) => t && !stop.has(t))
}

// Synonym defaults loaded from JSON; editable via Admin
const kbSynonymsDefaults = synonymsDefault

function canonicalize(tokens, syn) {
  const map = syn && typeof syn === 'object' && !Array.isArray(syn) ? syn : {}
  return tokens.map((t) => map[t] || t)
}

function jaccard(a, b) {
  const A = new Set(a)
  const B = new Set(b)
  const inter = [...A].filter((x) => B.has(x)).length
  const uni = new Set([...a, ...b]).size
  return uni ? inter / uni : 0
}

function searchKB(query, posts, services, faq, syn) {
  const q = canonicalize(tokenize(query), syn)
  let best = { score: 0, text: '', links: [], topic: 'kb' }

  const trySet = (score, text, links = []) => {
    if (score > best.score) best = { score, text, links, topic: 'kb' }
  }

  // FAQ
  ;(Array.isArray(faq) ? faq : []).forEach((item) => {
    if (!item || typeof item.q !== 'string' || typeof item.a !== 'string') return
    const score = jaccard(q, canonicalize(tokenize(item.q), syn))
    trySet(score, item.a)
  })

  // Posts
  posts.forEach((p) => {
    const score = jaccard(q, canonicalize(tokenize(`${p.title} ${p.excerpt} ${p.content || ''}`), syn))
    if (score > best.score) {
      trySet(score, `${p.excerpt} Read more in: ${p.title}.`, [{ label: p.title, to: `/blog/${p.slug}` }])
    }
  })

  // Services
  services.forEach((s) => {
    const score = jaccard(q, canonicalize(tokenize(`${s.title} ${s.description} ${(s.features||[]).join(' ')}`), syn))
    if (score > best.score) {
      trySet(score, `${s.title}: ${s.description}`, [{ label: 'View Services', to: '/services' }])
    }
  })

  return best
}

function makeLinks(postMap, topics) {
  const links = []
  topics.forEach((t) => {
    if (postMap[t]) links.push({ label: postMap[t].title, to: `/blog/${postMap[t].slug}` })
  })
  return links
}

function getBotReply(text, posts, services, faq, syn) {
  const t = normalize(text)
  const has = (...k) => k.some((w) => t.includes(w))

  const postMap = Object.fromEntries(
    posts.map((p) => {
      if (p.slug.includes('sukuk')) return ['sukuk', p]
      if (p.slug.includes('zakat')) return ['zakat', p]
      if (p.slug.includes('screen')) return ['screen', p]
      if (p.slug.includes('purification')) return ['purification', p]
      return [p.slug, p]
    })
  )

  // Start Advisor (product finder) flow triggers
  if (has('advisor', 'recommend', 'suggest', 'which', 'suitable', 'help choose', 'product', 'portfolio', 'guidance'))
    return {
      topic: 'advisor',
      text: 'Let’s find a suitable option. What is your primary goal: Income, Growth, or Balanced?',
      startFlow: 'advisor',
      suggestions: ['Income', 'Growth', 'Balanced'],
    }

  if (
    has(
      'share my details',
      'start now',
      'get started',
      'open account',
      'contact me',
      'speak to advisor',
      'talk to advisor'
    )
  )
    return {
      topic: 'lead',
      text: "Great — let’s get you started. What is your full name?",
      startFlow: 'lead',
      suggestions: ['Prefer to email us instead?', 'Open Contact page'],
    }

  if (has('hello', 'salam', 'assalamu', 'hi'))
    return {
      topic: 'greeting',
      text: 'Wa alaikum assalam. How can I help you with Islamic investing today?',
      suggestions: ['What is Shariah compliance?', 'How do you screen?', 'Tell me about sukuk', 'Fees and minimums'],
    }

  if (has('shariah', 'halal', 'islamic'))
    return {
      topic: 'shariah',
      text:
        'Shariah-compliant investing avoids riba and unethical sectors, applies financial ratio screens, and purifies incidental income.',
      links: makeLinks(postMap, ['screen', 'purification']),
      suggestions: ['How do you screen?', 'What about purification?', 'Is Zakat applicable?', 'How to get started?'],
    }

  if (has('riba', 'interest'))
    return {
      topic: 'riba',
      text: 'Riba (interest) is avoided by using asset-backed structures and profit–loss sharing rather than fixed interest.',
      suggestions: ['Tell me about sukuk', 'Do you offer income products?', 'What are the risks?', 'Fees and charges'],
    }

  if (has('sukuk', 'bond'))
    return {
      topic: 'sukuk',
      text: 'Sukuk are certificates linked to real assets. Returns come from asset performance or lease income, not interest.',
      links: makeLinks(postMap, ['sukuk']),
      suggestions: ['How risky are sukuk?', 'Income frequency?', 'Minimum investment?', 'Screening methodology'],
    }

  if (has('screen', 'filter', 'methodology', 'ratio'))
    return {
      topic: 'screening',
      text: 'Screening includes sector exclusions and financial thresholds on debt and impure income per recognized standards.',
      links: makeLinks(postMap, ['screen']),
      suggestions: ['What sectors are excluded?', 'Which ratios?', 'Who oversees compliance?', 'Purification process'],
    }

  if (has('purification', 'purify', 'taint'))
    return {
      topic: 'purification',
      text: 'Purification donates incidental non-compliant income to charity. We publish indicative amounts for supported products.',
      links: makeLinks(postMap, ['purification']),
      suggestions: ['How is it calculated?', 'How often?', 'Is it mandatory?', 'Zakat guidance'],
    }

  if (has('zakat'))
    return {
      topic: 'zakat',
      text:
        'Zakat depends on asset type and intent. We provide general guidance, but personal circumstances vary; consult a scholar.',
      links: makeLinks(postMap, ['zakat']),
      suggestions: ['What rate to apply?', 'On which assets?', 'When to pay?', 'Contact support'],
    }

  if (has('risk', 'volatility', 'downside'))
    return {
      topic: 'risk',
      text:
        'All investments carry risk. Diversification and suitable asset allocation help manage volatility, but capital is at risk.',
      suggestions: ['What are your products?', 'Income vs growth?', 'Performance track record?', 'Fees and costs'],
    }

  if (has('fee', 'charge', 'cost', 'pricing'))
    return {
      topic: 'fees',
      text: 'Fees vary by product and mandate. Management fees are transparent and disclosed before you invest.',
      suggestions: ['Any minimums?', 'What’s included?', 'Are there exit costs?', 'Contact a specialist'],
    }

  if (has('minimum', 'start', 'open', 'account', 'invest'))
    return {
      topic: 'onboarding',
      text:
        'You can start with a modest amount depending on the product. Use the Contact page to discuss suitable options.',
      suggestions: ['Share my details', 'How to contact?', 'What documents are needed?', 'Timeline to onboard?'],
    }

  if (has('contact', 'email', 'phone', 'support'))
    return {
      topic: 'contact',
      text: 'Please use the Contact page to send us a message. We typically respond within one business day.',
      suggestions: ['Share my details', 'Open Contact page', 'Fees and minimums', 'Sukuk income'],
    }

  if (has('performance', 'return', 'track'))
    return {
      topic: 'performance',
      text:
        'Past performance is not a reliable indicator of future results. We focus on prudent, compliant processes.',
      suggestions: ['Risk management', 'Asset allocation', 'Income vs growth', 'Contact a specialist'],
    }

  if (has('help', 'commands'))
    return {
      topic: 'help',
      text: 'You can ask about Shariah, sukuk, screening, purification, Zakat, fees, risks, or onboarding. Try the quick suggestions below.',
      suggestions: ['Start Product Finder', 'Tell me about sukuk', 'How do you screen?', 'Fees and minimums'],
    }

  if (has('thank', 'thanks', 'shukria', 'jazakallah'))
    return {
      topic: 'gratitude',
      text: 'You are most welcome. If you have more questions, I am here to help.',
      suggestions: ['Open Contact page', 'Tell me about sukuk', 'How do you screen?'],
    }

  if (has('bye', 'goodbye', 'khuda hafiz', 'ma as-salama'))
    return {
      topic: 'goodbye',
      text: 'Ma as-salaama. Wishing you success with values-driven investing.',
    }

  // Fallback → try knowledge base search
  const kb = searchKB(text, posts, services, faq, syn)
  if (kb.score >= 0.28) {
    return {
      topic: 'kb',
      text: kb.text,
      links: kb.links,
      suggestions: ['Open Contact page', 'Tell me about sukuk', 'How do you screen?'],
    }
  }

  return {
    topic: 'fallback',
    text:
      'I did not fully catch that. Could you rephrase or ask about Shariah, sukuk, screening, purification, fees, or getting started?',
    suggestions: ['What is Shariah compliance?', 'Tell me about sukuk', 'How do you screen?', 'How to contact?'],
  }
}

export function AppProvider({ children }) {
  const [posts] = useState(initialPosts)
  const [services] = useState(initialServices)
  const initialGreeting = {
    sender: 'bot',
    text:
      'Assalamu alaikum. Ask me about Shariah investing, sukuk, screening, purification, fees, Zakat, or getting started.',
    ts: Date.now(),
    topic: 'greeting',
    suggestions: ['What is Shariah compliance?', 'Tell me about sukuk', 'How do you screen?', 'Fees and minimums'],
  }
  const [chat, setChat] = useState(() => {
    try {
      const raw = localStorage.getItem('afc_chat')
      return raw ? JSON.parse(raw) : [initialGreeting]
    } catch {
      return [initialGreeting]
    }
  })
  const [typing, setTyping] = useState(false)
  const [lastTopic, setLastTopic] = useState('greeting')
  const [flow, setFlow] = useState(null) // e.g., 'lead'
  const [flowStep, setFlowStep] = useState(0)
  const [lead, setLead] = useState({ name: '', email: '', interest: '', notes: '' })
  const [kbFaq, setKbFaq] = useState(() => {
    try {
      const raw = localStorage.getItem('afc_kb_faq')
      return raw ? JSON.parse(raw) : kbFaqDefaults
    } catch {
      return kbFaqDefaults
    }
  })
  const [kbSynonyms, setKbSynonyms] = useState(() => {
    try {
      const raw = localStorage.getItem('afc_kb_synonyms')
      return raw ? JSON.parse(raw) : kbSynonymsDefaults
    } catch {
      return kbSynonymsDefaults
    }
  })
  const [advisor, setAdvisor] = useState({ goal: '', horizon: '', risk: '' })
  const suggestions = chat.length ? chat[chat.length - 1].suggestions || initialGreeting.suggestions : initialGreeting.suggestions

  useEffect(() => {
    try { localStorage.setItem('afc_chat', JSON.stringify(chat)) } catch {}
  }, [chat])

  // Keep chat history bounded to avoid excessive localStorage growth
  useEffect(() => {
    if (chat.length > 120) {
      setChat((c) => c.slice(-100))
    }
  }, [chat])

  const clearChat = () => {
    setChat([{ ...initialGreeting, ts: Date.now() }])
    setLastTopic('greeting')
    setFlow(null)
    setFlowStep(0)
    setLead({ name: '', email: '', interest: '', notes: '' })
    setAdvisor({ goal: '', horizon: '', risk: '' })
  }

  const rate = (ts, value) => {
    setChat((c) => {
      const updated = c.map((m) => (m.sender === 'bot' && m.ts === ts ? { ...m, feedback: value } : m))
      if (value === 'down') {
        return [
          ...updated,
          {
            sender: 'bot',
            text: 'Sorry that was not helpful. Would you like to contact a specialist or try a different question?',
            ts: Date.now(),
            topic: 'support',
            suggestions: ['Open Contact page', 'Rephrase my question', 'Share my details'],
          },
        ]
      }
      return updated
    })
  }

  const sendMessage = (text) => {
    if (!text || !text.trim()) return
    const input = text.trim()
    const now = Date.now()
    const userMsg = { sender: 'user', text: input, ts: now }
    setChat((c) => [...c, userMsg])
    setTyping(true)

    // Slash commands
    if (input.startsWith('/')) {
      const cmd = input.slice(1).trim().toLowerCase()
      const say = (msg, sugg = []) => {
        setChat((c) => [...c, { sender: 'bot', text: msg, ts: Date.now(), topic: 'command', suggestions: sugg }])
        setTyping(false)
      }
      if (cmd === 'help') return say('Commands: /help, /clear, /export, /contact, /lead', ['Open Contact page', 'Share my details'])
      if (cmd === 'clear') { setTyping(false); clearChat(); return }
      if (cmd === 'export') return say('Use Export in the chat header to download your transcript.', ['Export now', 'Open Contact page'])
      if (cmd === 'contact') return say('I can take you to the Contact page below.', ['Open Contact page'])
      if (cmd === 'lead') {
        setFlow('lead'); setFlowStep(0); setLead({ name: '', email: '', interest: '', notes: '' })
        return say('Great — let’s get you started. What is your full name?', ['Prefer to email us instead?', 'Open Contact page'])
      }
      if (cmd === 'advisor') {
        setFlow('advisor'); setFlowStep(0); setAdvisor({ goal: '', horizon: '', risk: '' })
        return say('Let’s find a suitable option. What is your primary goal: Income, Growth, or Balanced?', ['Income', 'Growth', 'Balanced'])
      }
      return say('Unknown command. Try /help for a list of commands.', ['Open Contact page', 'Share my details'])
    }

    // Handle Advisor (product finder) flow
    if (flow === 'advisor') {
      const proceedAdvisor = () => {
        const sendBot = (msg, opts = {}) => {
          setChat((c) => [
            ...c,
            { sender: 'bot', text: msg, ts: Date.now(), topic: 'advisor', suggestions: opts.suggestions, links: opts.links },
          ])
        }

        const tnorm = normalize(input)

        const parseGoal = () => {
          if (/income|cash ?flow|sukuk|yield|rent|dividend/.test(tnorm)) return 'Income'
          if (/growth|equity|stock|share|appreciation/.test(tnorm)) return 'Growth'
          if (/balanced|mix|both|blend/.test(tnorm)) return 'Balanced'
          return ''
        }
        const parseHorizon = () => {
          if (/short|< ?2|1\s?y|1\s?year|months?/.test(tnorm)) return 'Short'
          if (/long|> ?5|6\+|7\+|8\+|10\+|decade|10\s?y|10\s?years/.test(tnorm)) return 'Long'
          if (/medium|2-5|2 to 5|3\s?y|5\s?y/.test(tnorm)) return 'Medium'
          return ''
        }
        const parseRisk = () => {
          if (/low|conservative|cautious|defensive/.test(tnorm)) return 'Low'
          if (/high|aggressive|adventurous/.test(tnorm)) return 'High'
          if (/medium|moderate|balanced/.test(tnorm)) return 'Medium'
          return ''
        }

        if (flowStep === 0) {
          const goal = parseGoal()
          if (!goal) {
            sendBot('Please choose a goal: Income, Growth, or Balanced.', { suggestions: ['Income', 'Growth', 'Balanced'] })
          } else {
            setAdvisor((a) => ({ ...a, goal }))
            setFlowStep(1)
            sendBot('What is your investment horizon? Short (<2y), Medium (2–5y), or Long (>5y)?', { suggestions: ['Short', 'Medium', 'Long'] })
          }
          setTyping(false)
          return
        }

        if (flowStep === 1) {
          const horizon = parseHorizon()
          if (!horizon) {
            sendBot('Please specify horizon: Short (<2y), Medium (2–5y), or Long (>5y).', { suggestions: ['Short', 'Medium', 'Long'] })
          } else {
            setAdvisor((a) => ({ ...a, horizon }))
            setFlowStep(2)
            sendBot('What is your risk tolerance? Low, Medium, or High?', { suggestions: ['Low', 'Medium', 'High'] })
          }
          setTyping(false)
          return
        }

        if (flowStep === 2) {
          const risk = parseRisk()
          if (!risk) {
            sendBot('Please choose a risk level: Low, Medium, or High.', { suggestions: ['Low', 'Medium', 'High'] })
            setTyping(false)
            return
          }
          const prefs = { ...advisor, risk }
          setAdvisor(prefs)

          // Recommendation mapping
          const equity = services.find((s) => /equity|portfolio/i.test(s.title))
          const income = services.find((s) => /sukuk|income/i.test(s.title))
          const advisory = services.find((s) => /screening|compliance/i.test(s.title))
          const recLinks = []
          const recNames = []

          const wantIncome = prefs.goal === 'Income' || prefs.risk === 'Low'
          const wantGrowth = prefs.goal === 'Growth' || prefs.horizon === 'Long' || prefs.risk === 'High'
          const wantBalanced = prefs.goal === 'Balanced' || prefs.horizon === 'Medium'

          if (wantIncome && income) { recLinks.push({ label: income.title, to: '/services' }); recNames.push(income.title) }
          if (wantGrowth && equity) { recLinks.push({ label: equity.title, to: '/services' }); recNames.push(equity.title) }
          if (wantBalanced && equity && income) {
            if (!recNames.includes(income.title)) { recLinks.push({ label: income.title, to: '/services' }); recNames.push(income.title) }
            if (!recNames.includes(equity.title)) { recLinks.push({ label: equity.title, to: '/services' }); recNames.push(equity.title) }
          }
          if (advisory) recLinks.push({ label: advisory.title, to: '/services' })

          const summary = `Based on your answers (Goal: ${prefs.goal}, Horizon: ${prefs.horizon}, Risk: ${prefs.risk}), we suggest: ${recNames.join(' and ') || 'a tailored discussion with our advisor'}.`
          sendBot(summary, { links: recLinks, suggestions: ['Open Contact page', 'Share my details', 'View Services'] })
          setFlow(null)
          setFlowStep(0)
          setLastTopic('advisor')
          setTyping(false)
          return
        }
      }

      window.setTimeout(proceedAdvisor, 400)
      return
    }

    // Handle active multi-turn flows first
    if (flow === 'lead') {
      const proceedLead = () => {
        const sendBot = (msg, opts = {}) => {
          setChat((c) => [
            ...c,
            { sender: 'bot', text: msg, ts: Date.now(), topic: 'lead', suggestions: opts.suggestions, links: opts.links },
          ])
        }

        if (flowStep === 0) {
          // Capture name
          if (input.length < 2) {
            sendBot('Please share your full name to proceed.', { suggestions: ['Prefer to email us instead?', 'Open Contact page'] })
          } else {
            setLead((l) => ({ ...l, name: input }))
            setFlowStep(1)
            sendBot('Thanks. What is your email address?')
          }
          setTyping(false)
          return
        }

        if (flowStep === 1) {
          // Capture email
          const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input)
          if (!ok) {
            sendBot('That does not look like a valid email. Please enter a valid email address.')
          } else {
            setLead((l) => ({ ...l, email: input }))
            setFlowStep(2)
            sendBot('What are you primarily interested in? (e.g., Sukuk income, Equity growth, Advisory)')
          }
          setTyping(false)
          return
        }

        if (flowStep === 2) {
          // Capture interest
          if (!input) {
            sendBot('Please tell us what you are interested in (you can write a short phrase).')
          } else {
            setLead((l) => ({ ...l, interest: input }))
            setFlowStep(3)
            sendBot('Any notes you would like to add? (Type "skip" to continue)')
          }
          setTyping(false)
          return
        }

        if (flowStep === 3) {
          // Capture notes (optional)
          const notes = input.toLowerCase() === 'skip' ? '' : input
          setLead((l) => ({ ...l, notes }))
          const finalLead = { ...lead, notes: notes || lead.notes }
          try { localStorage.setItem('afc_lead', JSON.stringify(finalLead)) } catch {}
          setFlow(null)
          setFlowStep(0)
          setLastTopic('lead')
          sendBot(
            `Thank you${finalLead.name ? `, ${finalLead.name}` : ''}. We saved your details to prefill the Contact form. You can open the Contact page to review and submit.`,
            { suggestions: ['Open Contact page', 'Start over', 'Talk about sukuk'] }
          )
          setTyping(false)
          return
        }
      }

      // Defer slightly to show typing feedback
      window.setTimeout(proceedLead, 400)
      return
    }

    window.setTimeout(() => {
      const reply = getBotReply(input, posts, services, kbFaq, kbSynonyms)

      // simple follow-up: if user asks for more/details and we have lastTopic
      const tnorm = normalize(input)
      if ((tnorm.includes('more') || tnorm.includes('detail')) && lastTopic && reply.topic === 'fallback') {
        if (lastTopic === 'sukuk') reply.text += ' Sukuk involve ownership in assets; common types include Ijara (lease) and Murabaha (cost-plus).'
        if (lastTopic === 'screening') reply.text += ' Ratios typically cap interest-bearing debt and impure income within recognized thresholds.'
        reply.topic = lastTopic
      }

      if (reply.startFlow === 'lead') {
        setFlow('lead')
        setFlowStep(0)
        setLead({ name: '', email: '', interest: '', notes: '' })
      }
      if (reply.startFlow === 'advisor') {
        setFlow('advisor')
        setFlowStep(0)
        setAdvisor({ goal: '', horizon: '', risk: '' })
      }

      setChat((c) => [
        ...c,
        {
          sender: 'bot',
          text: reply.text,
          ts: Date.now(),
          topic: reply.topic,
          links: reply.links,
          suggestions: reply.suggestions,
        },
      ])
      setLastTopic(reply.topic)
      setTyping(false)
    }, 600)
  }

  const getExportText = () => {
    const lines = chat.map((m) => `${m.sender === 'bot' ? 'Bot' : 'You'}: ${m.text}`)
    return lines.join('\n')
  }

  const updateFaq = (list) => {
    setKbFaq(list)
    try { localStorage.setItem('afc_kb_faq', JSON.stringify(list)) } catch {}
  }

  const updateSynonyms = (map) => {
    setKbSynonyms(map)
    try { localStorage.setItem('afc_kb_synonyms', JSON.stringify(map)) } catch {}
  }

  const resetKb = () => {
    setKbFaq(kbFaqDefaults)
    setKbSynonyms(kbSynonymsDefaults)
    try {
      localStorage.setItem('afc_kb_faq', JSON.stringify(kbFaqDefaults))
      localStorage.setItem('afc_kb_synonyms', JSON.stringify(kbSynonymsDefaults))
    } catch {}
  }

  const value = useMemo(
    () => ({ posts, services, chat, typing, suggestions, sendMessage, clearChat, rate, getExportText, kbFaq, kbSynonyms, updateFaq, updateSynonyms, resetKb }),
    [posts, services, chat, typing, suggestions, kbFaq, kbSynonyms]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  return useContext(AppContext)
}
