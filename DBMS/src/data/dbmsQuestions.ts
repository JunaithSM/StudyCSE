import { Question, Unit } from '../types';

export const UNITS: Unit[] = [
  {
    id: 1,
    code: 'UNIT I',
    title: 'Introduction to Database',
    description: 'Database system architecture, Three-Schema ANSI-SPARC architecture, Entity-Relationship (ER) modeling, relational database systems, schemas, keys, and relational algebra operations.'
  },
  {
    id: 2,
    code: 'UNIT II',
    title: 'Database Design & SQL',
    description: 'Functional dependencies, normalization theories (1NF, 2NF, 3NF, BCNF, 4NF, 5NF), lossless join decomposition, SQL standards, joins, nested queries, views, procedures, and triggers.'
  },
  {
    id: 3,
    code: 'UNIT III',
    title: 'Transactions',
    description: 'ACID properties, transaction cycle, schedule serializability, concurrency controls (lock-based 2PL, timestamping, validation-based), deadlock resolutions, and recovery processes.'
  },
  {
    id: 4,
    code: 'UNIT IV',
    title: 'Implementation Techniques',
    description: 'RAID configurations, indexing models (ordered indices, detailed B-Trees and B+ Trees), static and dynamic hashing, query execution phases, cost computations, and tree optimizations.'
  },
  {
    id: 5,
    code: 'UNIT V',
    title: 'Advanced Topics & NoSQL',
    description: 'Distributed databases (transparency, replication, CAP theorem, 2PC protocol), NoSQL database classification, and MongoDB architecture, types, and complete CRUD queries.'
  }
];

export const DBMS_QUESTIONS: Question[] = [
  // ==================== UNIT I ====================
  {
    id: 'u1_q1',
    unitId: 1,
    unitName: 'Introduction to Database',
    type: '2marks',
    question: 'Define Database Management System (DBMS). State its primary advantages over traditional file-processing networks.',
    answer: `<strong>Database Management System (DBMS)</strong> is a computerized software system that enables users to define, create, maintain, and control access to structured collections of data.<br/><br/>
    <strong>Primary Advantages over File-Processing Systems:</strong>
    <ul class="list-disc pl-5 space-y-1 mt-2">
      <li><strong>Reduced Security Risks & Controlled Redundancy:</strong> Master records store data centrally, resolving conflict sync errors.</li>
      <li><strong>Data Consistency:</strong> Any updates automatically cascade, eliminating conflicting data representations.</li>
      <li><strong>Flexible Access & Easy Querying:</strong> Programmers can use standardized languages like SQL rather than custom file readers.</li>
      <li><strong>Transaction Isolation:</strong> Concurrent users cannot corrupt shared records (ACID assurance).</li>
    </ul>`,
    keywords: ['DBMS', 'Advantages', 'File system', 'Consistency'],
    markingScheme: ['DBMS definition: 1 Mark', 'Two primary advantages with brief points: 1 Mark']
  },
  {
    id: 'u1_q2',
    unitId: 1,
    unitName: 'Introduction to Database',
    type: '2marks',
    question: 'Differentiate between physical data independence and logical data independence.',
    answer: `The three-schema architecture provides two forms of data independence:
    <div class="overflow-x-auto mt-2">
      <table class="min-w-full text-xs font-sans divide-y divide-gray-200 border border-gray-100">
        <thead class="bg-gray-50 font-medium text-gray-700">
          <tr>
            <th class="px-3 py-2 text-left">Physical Data Independence</th>
            <th class="px-3 py-2 text-left">Logical Data Independence</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100 text-gray-600">
          <tr>
            <td class="px-3 py-2">The capacity to modify the internal physical schema (e.g., changing file compression, indexes, physical disks) without altering conceptual or logical structures.</td>
            <td class="px-3 py-2">The capacity to modify the logical conceptual schema (e.g., adding attributes or split relations) without changing external schemas or application scripts.</td>
          </tr>
          <tr>
            <td class="px-3 py-2"><strong>Level:</strong> Relates to the Internal -> Conceptual mapping interface.</td>
            <td class="px-3 py-2"><strong>Level:</strong> Relates to the Conceptual -> External mapping interface.</td>
          </tr>
        </tbody>
      </table>
    </div>`,
    keywords: ['Physical data independence', 'Logical data independence', 'Syllabus Schema'],
    markingScheme: ['Physical Data Independence detail: 1 Mark', 'Logical Data Independence detail: 1 Mark']
  },
  {
    id: 'u1_q3',
    unitId: 1,
    unitName: 'Introduction to Database',
    type: '2marks',
    question: 'Explain the difference between Super Key, Candidate Key, and Primary Key using a relevant example.',
    answer: `Consider relation <code>Employee(Emp_ID, SSN, Name, Email, Dept)</code>:
    <ul class="list-disc pl-5 mt-2 space-y-1">
      <li><strong>Super Key (SK):</strong> Any set of attributes that uniquely identifies a tuple. Example: <code>{Emp_ID, Name}</code>, <code>{SSN, Email}</code>, <code>{Emp_ID}</code>.</li>
      <li><strong>Candidate Key (CK):</strong> A minimal super key (no sub-properties can define uniqueness). Example: <code>{Emp_ID}</code>, <code>{SSN}</code>, <code>{Email}</code> are independent candidate keys.</li>
      <li><strong>Primary Key (PK):</strong> The specific candidate key chosen by the DBA to enforce global system index and structure maps. Standardly: <code>Emp_ID</code>. It cannot contain non-valued (NULL) parameters.</li>
    </ul>`,
    keywords: ['Super Key', 'Candidate Key', 'Primary Key', 'Integrity Keys'],
    markingScheme: ['Key Definitions: 1 Mark', 'Correct mapping representation examples: 1 Mark']
  },
  {
    id: 'u1_q4',
    unitId: 1,
    unitName: 'Introduction to Database',
    type: '2marks',
    question: 'What is a Weak Entity Set? How is it represented in an Entity-Relationship (ER) diagram?',
    answer: `A <strong>Weak Entity Set</strong> is an entity set that does not possess sufficient attributes to form a primary key on its own. It is existential-dependent on a designated "identifying" strong entity set.<br/><br/>
    <strong>ER Diagram Representations:</strong>
    <ul class="list-disc pl-5 mt-2 space-y-1">
      <li>The weak entity set is enclosed inside a <strong>double rectangle</strong>.</li>
      <li>The identifying relationship linking it to the strong owner is framed inside a <strong>double diamond</strong>.</li>
      <li>The partial key (discriminator) of the weak entity is marked with a <strong>dashed underline</strong>.</li>
    </ul>`,
    keywords: ['Weak Entity', 'Double Rectangle', 'Discriminator', 'ERD'],
    markingScheme: ['Definition of weak entity: 1 Mark', 'Graphical details (Double rectangle, double diamond, dashed underline): 1 Mark']
  },
  {
    id: 'u1_q5',
    unitId: 1,
    unitName: 'Introduction to Database',
    type: '2marks',
    question: 'List the roles and responsibilities of a Database Administrator (DBA) in an enterprise environment.',
    answer: `A DBA holds complete managerial authority over the operational status of database resources:
    <ol class="list-decimal pl-5 mt-2 space-y-1">
      <li><strong>Schema Definition:</strong> Creating logical schemas, logical tables, and mapping rules.</li>
      <li><strong>Storage Structure and Access Strategy Definition:</strong> Determining index locations, partitions, and storage files.</li>
      <li><strong>Granting User Access Privileges:</strong> Defining security profiles, database accounts, and granular access rights.</li>
      <li><strong>Backup & Disaster Recovery Plans:</strong> Creating copies and scheduling transaction-log archives.</li>
    </ol>`,
    keywords: ['Database Administrator', 'DBA', 'Roles', 'Backup', 'Rules'],
    markingScheme: ['Listing at least three correct DBA operations: 2 Marks']
  },
  {
    id: 'u1_q6',
    unitId: 1,
    unitName: 'Introduction to Database',
    type: '2marks',
    question: 'What is Relational Algebra? Define the fundamental operations that form its mathematical baseline.',
    answer: `<strong>Relational Algebra</strong> is a procedural query language that acts on relational instances to construct output sets. It is a mathematical language defining step-by-step query algebra.<br/><br/>
    <strong>Fundamental Operators:</strong>
    <ul class="list-disc pl-5 mt-2 text-xs space-y-1">
      <li><strong>Selection (σ):</strong> Filters rows fulfilling conditions. (Unary)</li>
      <li><strong>Projection (π):</strong> Selects specified columns. (Unary)</li>
      <li><strong>Union (∪):</strong> Gathers tuples of both relations (relations must be union-compatible).</li>
      <li><strong>Set Difference (-):</strong> Finds tuples in one relation but not in the other.</li>
      <li><strong>Cartesian Product (×):</strong> Pairs every tuple of the first table with every tuple of the second.</li>
      <li><strong>Rename (ρ):</strong> Assigns standard aliases to relation sets or schemas.</li>
    </ul>`,
    keywords: ['Relational Algebra', 'Fundamental Operators', 'Selection', 'Projection'],
    markingScheme: ['Definition of Relational Algebra: 1 Mark', 'Four or more correct operator listings with symbols: 1 Mark']
  },
  {
    id: 'u1_q7',
    unitId: 1,
    unitName: 'Introduction to Database',
    type: '13marks',
    question: 'Explain the three-schema database architecture (ANSI-SPARC) in detail. Support your description with a clear structural diagram.',
    answer: `The <strong>ANSI-SPARC Three-Schema Architecture</strong> serves as the fundamental structural design for separating physical storage considerations from user applications. It is segmented into three distinct abstraction levels:
    
    <h4 class="font-semibold text-gray-800 mt-4 text-sm">1. The Three Abstraction Levels</h4>
    <ul class="list-disc pl-5 mt-2 space-y-2">
      <li><strong>External Level / View Schema:</strong> The highest level of data abstraction. It describes only the parts of the database relevant to individual user profiles (e.g., student grade portals read-only, staff edits). Users see only specialized virtual representations.</li>
      <li><strong>Conceptual Level / Logical Schema:</strong> The central logical layer. It describes <em>what</em> data is stored in the database and what relationships exist among them, representing the entire enterprise schema. It encapsulates tables, links, constraints, and custom business rules. It contains no trace of physical disks or compression files.</li>
      <li><strong>Internal Level / Physical Schema:</strong> The lowest storage level. It describes <em>how</em> data is physically saved on persistent media (magnetic drives, cloud blocks). It deals with file organizations, pages, buffer sizes, block pointers, indices (B+ Trees), and block compression maps.</li>
    </ul>

    <h4 class="font-semibold text-gray-800 mt-4 text-sm">2. Structural Architecture Diagram (Conceptual Representation)</h4>
    <div class="p-4 my-2 border border-white/10 bg-slate-950/60 rounded-xl text-slate-300 font-mono text-xs overflow-x-auto whitespace-pre block w-full no-scrollbar leading-relaxed">
  +------------------+     +------------------+     +------------------+
  |  External View 1 |     |  External View 2 |     |  External View N |
  +------------------+     +------------------+     +------------------+
           \\                         |                        /
            \\                        |                       /
          +-----------------------------------------------------+
          |              External-to-Conceptual Mapping         |
          +-----------------------------------------------------+
                                     |
                          +---------------------+
                          |   CONCEPTUAL LEVEL  |
                          |   (Logical Schema)  |
                          +---------------------+
                                     |
          +-----------------------------------------------------+
          |              Conceptual-to-Internal Mapping         |
          +-----------------------------------------------------+
                                     |
                          +---------------------+
                          |   INTERNAL LEVEL    |
                          |  (Physical Schema)  |
                          +---------------------+
                                     |
                             [ PHYSICAL DISK ]
    </div>

    <h4 class="font-semibold text-gray-800 mt-4 text-sm">3. Role of Mappings and Interfaces</h4>
    <p class="mt-1">
      Mappings maintain complete data independence. When physical details change (e.g., file block sizing), the conceptual schema remains static, and only the <strong>Conceptual-to-Internal mapping</strong> is adjusted by DBAs. If tables are split for normalization at the conceptual layer, the <strong>External-to-Conceptual mapping</strong> absorbs the change, ensuring that external user scripts and queries do not break.
    </p>`,
    keywords: ['ANSI-SPARC', 'Three-Schema', 'External Level', 'Logical Schema', 'Conceptual', 'Physical', 'Mapping'],
    markingScheme: [
      'Explaining Three levels (External, Conceptual, Internal): 5 Marks',
      'Creating a clear ASCI/Line architecture diagram: 4 Marks',
      'Explaining Data Independence (Logical & Physical mappings): 4 Marks'
    ]
  },
  {
    id: 'u1_q8',
    unitId: 1,
    unitName: 'Introduction to Database',
    type: '13marks',
    question: 'Discuss the core structural components of a Database Management System (DBMS). Frame your analysis with a systemic block architectural layout.',
    answer: `The runtime architecture of a modern DBMS is divided into distinct execution components categorized under the <strong>Query Processor</strong> and the <strong>Storage Manager</strong> modules:

    <h4 class="font-semibold text-gray-850 mt-3 text-sm">1. Query Processor Components</h4>
    <ul class="list-disc pl-5 mt-2 space-y-1.5 text-xs">
      <li><strong>DDL Interpreter:</strong> Parses and checks commands that define schemas (e.g., <code>CREATE</code>, <code>ALTER</code>). It populates the <em>Data Dictionary</em> (Metadata store) once verified.</li>
      <li><strong>DML Compiler / Query Optimizer:</strong> Translates high-level query languages (SQL) into low-level operational algebra trees. It estimates physical index search costs and selects an optimal execution plan.</li>
      <li><strong>Query Evaluation Engine:</strong> Executes the chosen low-level physical instruction tracks, pulling base records via the Storage Manager.</li>
    </ul>

    <h4 class="font-semibold text-gray-850 mt-3 text-sm">2. Storage Manager Components</h4>
    <ul class="list-disc pl-5 mt-2 space-y-1.5 text-xs">
      <li><strong>Authorization and Integrity Manager:</strong> Checks credentials to verify if users have execution rights and tests constraints (e.g., foreign keys) during mutations.</li>
      <li><strong>Transaction Manager:</strong> Ensures the database remains consistent despite power losses or application crashes, checking execution constraints before commits.</li>
      <li><strong>Buffer Manager:</strong> Controls the caching of pages from disk to high-speed virtual memory allocations (RAM), deciding when modified cache blocks must be flushed back.</li>
      <li><strong>File Manager:</strong> Administers space allocation on physical discs, configuring file pointers and base space schemas.</li>
    </ul>

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">3. System Architecture Block Diagram</h4>
    <div class="p-4 my-2 border border-white/10 bg-slate-950/60 rounded-xl text-slate-355 font-mono text-[11px] overflow-x-auto whitespace-pre block w-full no-scrollbar leading-relaxed">
                      [ Users: Programmers, DBAs, End-Users ]
                                      |
         +----------------------------+----------------------------+
         | (DML Queries)              | (DDL Commands)             | (App Scripts)
         v                            v                            v
   [ DML Compiler ]             [ DDL Interpreter ]       [ API Call Managers ]
         |                            |                            |
   [ Query Optimizer ]                |                            |
         |                            v                            |
         |                     +-----------------+                 |
         +-------------------->| DATA DICTIONARY |<----------------+
         |                     +-----------------+                 |
         v                                                         v
   [ Query Evaluation Engine ]<------------------------------------+
         |
         +---------+-------------------+
                   | (Fetch Records)   |
                   v                   v
            [ Buffer Manager ]   [ Transaction Manager ]
                   |                   |
            [ File Manager ]     [ Recovery & Log Manager ]
                   |                   |
         +---------------------------------------------------------+
         |                    PHYSICAL STORAGE MEDIA               |
         |   (Data Files, Search Indices, Log Buffers, Dictionary) |
         +---------------------------------------------------------+
    </div>`,
    keywords: ['DBMS Architecture', 'Query Processor', 'Storage Manager', 'Buffer Manager', 'Transaction Manager'],
    markingScheme: [
      'Query Processor description: 4 Marks',
      'Storage Manager description: 4 Marks',
      'System Architecture Block diagram illustration: 5 Marks'
    ]
  },
  {
    id: 'u1_q9',
    unitId: 1,
    unitName: 'Introduction to Database',
    type: '13marks',
    question: 'Discuss the Entity-Relationship (ER) model symbols and notation. Construct a comprehensive ER diagram structure for a standard University Enrollment System.',
    answer: `The <strong>Entity-Relationship (ER) model</strong> is a high-level conceptual design framework used to define data structures, entities, attributes, and relationships prior to physical schema mapping.

    <h4 class="font-semibold text-gray-800 mt-4 text-sm">1. Primary Notation Symbols</h4>
    <ul class="list-disc pl-5 mt-1 space-y-1">
      <li><strong>Rectangle:</strong> Strong Entity Set.</li>
      <li><strong>Double Rectangle:</strong> Weak Entity Set (e.g., student-dependent details which have no unique identity mapping).</li>
      <li><strong>Ellipse:</strong> Attribute.</li>
      <li><strong>Underlined Ellipse:</strong> Key Attribute (e.g., <code>ID</code>).</li>
      <li><strong>Dashed Ellipse:</strong> Derived Attribute (e.g., calculation based on birthdate: <code>Age</code>).</li>
      <li><strong>Multivalued Ellipse (Double border):</strong> Attribute carrying multiple potential values (e.g., <code>Phone_Numbers</code>).</li>
      <li><strong>Diamond:</strong> Relationship Set linking connected entities.</li>
    </ul>

    <h4 class="font-semibold text-gray-800 mt-4 text-sm">2. University ER Diagram structure Representation</h4>
    <div class="p-4 my-2 border border-white/10 bg-slate-950/60 rounded-xl text-slate-355 font-mono text-[11px] overflow-x-auto whitespace-pre block w-full no-scrollbar leading-relaxed">
     +-----------------------------------------------------------------+
     |                                                                 |
     |   ((PhoneNums)) [Double]           ((Age)) [Dashed]             |
     |         |                                |                      |
     |   +-----------+                    +-----------+                |
     |   |  STUDENT  |====( ENROLLS )====>|  COURSE   |                |
     |   +-----------+ (M)  Double diamonds  +-----------+             |
     |         |                                |                      |
     |    _Roll_No_ (PK)                      _Code_ (PK)              |
     |         |                                                       |
     |         | (Identifying Owner)                                   |
     |         v                                                       |
     |    || Dependents || [Weak Entity]                               |
     |    (Double Rectangle)                                           |
     |                                                                 |
     +-----------------------------------------------------------------+
    </div>
    
    <h4 class="font-semibold text-gray-800 mt-4 text-sm">3. Key Mapping cardinalities with constraints</h4>
    <p class="mt-1">
      The relationship <code>ENROLLS</code> maps <strong>Many-To-Many (M:N)</strong> since one student can enroll in multiple subjects, and a course has many students. Multi-valued property mappings like <code>PhoneNums</code> separate array listings from structured properties maintaining clear normalization bounds.
    </p>`,
    keywords: ['ER Model', 'ER-Diagram', 'Entities', 'Attributes', 'Cardinality', 'University'],
    markingScheme: [
      'Explanation of standard notations (Shapes, attributes): 4 Marks',
      'Accurate structural representation diagram: 5 Marks',
      'Explanation of Cardinality & Entity Dependencies (Weak, Strong, Multivalued): 4 Marks'
    ]
  },
  {
    id: 'u1_q10',
    unitId: 1,
    unitName: 'Introduction to Database',
    type: '15marks',
    question: 'A Banking Enterprise requires an operational database system. Design a complete conceptual model (ER Diagram), discuss structural attributes, and provide full Relational Schema transformation mappings.',
    answer: `This design is a complete mapping of high-volume banking systems.

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">1. Scenario description and Constraints</h4>
    <ul class="list-disc pl-5 mt-1 space-y-1 text-xs">
      <li><strong>Branch entity:</strong> Unique <code>Branch_Code</code>, <code>Branch_Name</code>, and <code>City</code>.</li>
      <li><strong>Customer entity:</strong> Unique <code>Cust_ID</code>, <code>Cust_Name</code>, <code>Address</code> (composed of door, street, block details), and multiple <code>Phone_Numbers</code>.</li>
      <li><strong>Account entity:</strong> Unique <code>Acc_No</code>, <code>Acc_Type</code> (e.g., Saving/Current), and <code>Balance</code>.</li>
      <li><strong>Loan entity:</strong> Unique <code>Loan_ID</code>, <code>Amount</code>, and <code>Term_Months</code>.</li>
      <li>Relationships: 
        <ul class="list-circle pl-5 mt-1">
          <li>Branches <em>maintain</em> Accounts (1:N map).</li>
          <li>Branches <em>offer</em> Loans (1:N map).</li>
          <li>Customers <em>hold</em> Accounts (M:N map due to joint accounts).</li>
          <li>Customers <em>take</em> Loans (M:N map).</li>
        </ul>
      </li>
    </ul>

    <h4 class="font-semibold text-gray-805 mt-4 text-sm">2. Complete System ER Diagram Representation</h4>
    <div class="p-4 my-2 border border-white/10 bg-slate-950/60 rounded-xl text-slate-355 font-mono text-[11px] overflow-x-auto whitespace-pre block w-full no-scrollbar leading-relaxed">
                             ((Phone_No)) [Double Ellipse]
                                 |
  +--------+ (1)  [Offers]  +----------+ (M)  [Borrower]   +------+
  | BRANCH |------<◇>-------| CUSTOMER |------<◇>----------| LOAN |
  +--------+                +----------+                   +------+
     | (1)                       | (M)                        |
     | [Maintains]               | [Account_Holder]           |_Loan_ID_ (PK)
     |                           |                            | Amount
     v                           v                            v
    <◇>                         <◇>
     | (N)                       | (N)
  +---------+                    |
  | ACCOUNT |<-------------------+
  +---------+
    _Acc_No_ (PK), Balance, Acc_Type
    </div>

    <h4 class="font-semibold text-gray-805 mt-4 text-sm">3. Relational Schema Mapping and Transformation Steps</h4>
    <p class="mb-2">Transforming the ER diagram into a physical relational database uses seven distinct mapping rules:</p>
    <ol class="list-decimal pl-5 mt-2 space-y-3 text-xs">
      <li>
        <strong>Rule 1: Map Strong Entities</strong>
        <p>Create separate relation structures with simple properties. Mark PKs.</p>
        <span class="font-mono text-blue-800 block mt-1 bg-blue-50/50 p-1 rounded">
          Branch(<u>Branch_Code</u>, Branch_Name, City)<br/>
          Account(<u>Acc_No</u>, Acc_Type, Balance, <i>Branch_Code</i>)<br/>
          Loan(<u>Loan_ID</u>, Amount, Term_Months, <i>Branch_Code</i>)
        </span>
        <em class="text-gray-500">Note: Foreign keys Branch_Code are added directly to the "Many" side entities (Account, Loan) to model the 1:N Maintains and Offers relationships.</em>
      </li>
      <li>
        <strong>Rule 2: Map Multivalued Attributes</strong>
        <p>Create a distinct relation for multivalued attributes (e.g., Customer Phone Numbers). The primary key is the combination of the owner's primary key and the attribute value.</p>
        <span class="font-mono text-blue-800 block mt-1 bg-blue-50/50 p-1 rounded">
          Customer(<u>Cust_ID</u>, Cust_Name, Door_No, Street, Block_City)<br/>
          Cust_Phone(<u><i>Cust_ID</i>, Phone_No</u>)
        </span>
      </li>
      <li>
        <strong>Rule 3: Map M:N Relationship Sets (Borrower & Account_Holder)</strong>
        <p>Represent M:N relationships as distinct tables mapping foreign keys from both target tables. These form a composite primary key.</p>
        <span class="font-mono text-blue-800 block mt-1 bg-blue-50/50 p-1 rounded">
          Borrower(<u><i>Cust_ID</i>, <i>Loan_ID</i></u>)<br/>
          Account_Holder(<u><i>Cust_ID</i>, <i>Acc_No</i></u>, Access_Date)
        </span>
      </li>
    </ol>`,
    keywords: ['Banking DB', 'ER Diagram mapping', 'Relational Schema Conversion', 'Multivalued Attribute schema'],
    markingScheme: [
      'Problem definition, scope description, constraints: 3 Marks',
      'Accurate and detailed operational ER Diagram design: 6 Marks',
      'Relational Schema Translation output with constraints: 6 Marks'
    ]
  },
  {
    id: 'u1_q11',
    unitId: 1,
    unitName: 'Introduction to Database',
    type: '15marks',
    question: 'Examine procedural relational query structures. Discuss the fundamental and additional operations of Relational Algebra, and show their execution on a real relational dataset.',
    answer: `Relational algebra operations form the mathematical theoretical foundation of logical engines like SQL.

    <h4 class="font-semibold text-gray-800 mt-2 text-sm">1. Relational Algebra Classifications</h4>
    <ul class="list-disc pl-5 text-xs mt-1 space-y-1">
      <li><strong>Unary Operators:</strong> Accept a single relation operand (e.g., Selection <strong>&sigma;</strong> and Projection <strong>&pi;</strong>).</li>
      <li><strong>Binary Operators:</strong> Accept two relation operands (e.g., Union <strong>&cup;</strong>, Difference <strong>&minus;</strong>, Cartesian Product <strong>&times;</strong>).</li>
      <li><strong>Derived/Additional Operators:</strong> Constructed from combinations of fundamental operators to simplify complex queries (e.g., Natural Join <strong>&#8904;</strong>, Theta Join <strong>&#8904;<sub>&theta;</sub></strong>, Intersection <strong>&cap;</strong>, Division <strong>&divide;</strong>).</li>
    </ul>

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">2. Source Dataset Representation</h4>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
      <div class="border border-white/10 p-3 bg-slate-950/60 rounded-xl text-slate-300">
        <strong class="text-xs font-mono block mb-1.5 text-blue-405">Relation: Student(S_ID, Name, Dept)</strong>
        <pre class="text-[10px] font-mono leading-none overflow-x-auto">
S_ID | Name  | Dept
-------------------
S01  | Alice | CSE
S02  | Bob   | ECE
S03  | David | CSE
        </pre>
      </div>
      <div class="border border-white/10 p-3 bg-slate-950/60 rounded-xl text-slate-300">
        <strong class="text-xs font-mono block mb-1.5 text-blue-405">Relation: Course(C_ID, Title, Dept)</strong>
        <pre class="text-[10px] font-mono leading-none overflow-x-auto">
C_ID | Title | Dept
-------------------
CS11 | DBMS  | CSE
EC22 | VLSI  | ECE
        </pre>
      </div>
    </div>

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">3. Operation Breakdowns & Execution results</h4>
    <ul class="list-decimal pl-5 text-xs space-y-2 mt-1">
      <li>
        <strong>Selection (&sigma;):</strong> Filters rows.
        <div class="font-mono text-blue-300 mt-1">&sigma;<sub>Dept = 'CSE'</sub>(Student)</div>
        <p class="text-slate-405 block text-xs mt-0.5">Returns Alice and David tuples.</p>
      </li>
      <li>
        <strong>Projection (&pi;):</strong> Projects unique column fields.
        <div class="font-mono text-blue-300 mt-1">&pi;<sub>Name, Dept</sub>(Student)</div>
        <p class="text-slate-405 text-xs mt-0.5">Discards S_ID, projecting name and department records, automatically eliminating duplicates.</p>
      </li>
      <li>
        <strong>Natural Join (&#8904;):</strong> Couples attributes on matching columns across relations.
        <div class="font-mono text-blue-300 mt-1">Student &#8904; Course</div>
        <p class="text-slate-405 text-xs mt-0.5">Pairs tuples where Student.Dept matches Course.Dept.</p>
        <span class="font-mono text-[10px] text-emerald-300 bg-emerald-950/40 block mt-1.5 p-2 rounded-xl border border-emerald-500/20 overflow-x-auto block w-full no-scrollbar">
          S_ID | Name  | Dept | C_ID | Title<br/>
          ----------------------------------<br/>
          S01  | Alice | CSE  | CS11 | DBMS<br/>
          S02  | Bob   | ECE  | EC22 | VLSI<br/>
          S03  | David | CSE  | CS11 | DBMS
        </span>
      </li>
      <li>
        <strong>Division (&divide;):</strong> Relies on finding tuples in one relation connected to all relevant target tuples in another. It represents "Find parents matching all features" logical operations.
      </li>
    </ul>`,
    keywords: ['Relational algebra', 'Selection', 'Projection', 'Natural join', 'Division operator'],
    markingScheme: [
      'Classification table and descriptions of fundamental types (6 operators): 6 Marks',
      'Detailing additional operators (Join, Division, Intersect): 4 Marks',
      'Real example dataset with algebra calculations: 5 Marks'
    ]
  },

  // ==================== UNIT II ====================
  {
    id: 'u2_q1',
    unitId: 2,
    unitName: 'Database Design & SQL',
    type: '2marks',
    question: 'What is a Functional Dependency (FD)? State Armstrong’s Axioms for FD deductions.',
    answer: `A <strong>Functional Dependency (FD)</strong> is a constraint between two sets of attributes in a relation. If <code>X → Y</code> holds, it means if two tuples agree on attributes <code>X</code>, they must also agree on attributes <code>Y</code>.<br/><br/>
    <strong>Armstrong's Axioms (Fundamental Rules):</strong>
    <ul class="list-disc pl-5 mt-1 space-y-1 text-xs">
      <li><strong>Reflexivity:</strong> If <code>Y ⊆ X</code>, then <code>X → Y</code> holds.</li>
      <li><strong>Augmentation:</strong> If <code>X → Y</code> holds, then <code>XZ → YZ</code> holds for any <code>Z</code>.</li>
      <li><strong>Transitivity:</strong> If <code>X → Y</code> and <code>Y → Z</code>, then <code>X → Z</code> holds.</li>
    </ul>`,
    keywords: ['Functional Dependency', 'Armstrongs Axioms', 'Transitivity', 'Reflexivity', 'Augmentation'],
    markingScheme: ['Functional Dependency explanation (X -> Y): 1 Mark', 'Three correct Armstrong’s Axioms: 1 Mark']
  },
  {
    id: 'u2_q2',
    unitId: 2,
    unitName: 'Database Design & SQL',
    type: '2marks',
    question: 'State the formal design definitions of First Normal Form (1NF) and Second Normal Form (2NF).',
    answer: `<strong>First Normal Form (1NF):</strong> A relation is in 1NF if and only if every attribute domain contains only atomic, indivisible values. Multi-valued entry files or repeating groups are strictly forbidden.<br/><br/>
    <strong>Second Normal Form (2NF):</strong> A relation is in 2NF if:
    <ol class="list-decimal pl-5 mt-1 text-xs space-y-1">
      <li>It is in 1NF.</li>
      <li>No non-prime (non-key) attribute is functionally dependent on a subset of any candidate key (meaning: <strong>no partial dependencies</strong> are allowed. Non-prime fields must depend on the <em>entire</em> candidate key).</li>
    </ol>`,
    keywords: ['1NF', '2NF', 'Partial dependency', 'Atomic values'],
    markingScheme: ['1NF definition: 1 Mark', '2NF definition (no partial dependency logic): 1 Mark']
  },
  {
    id: 'u2_q3',
    unitId: 2,
    unitName: 'Database Design & SQL',
    type: '2marks',
    question: 'Define Boyce-Codd Normal Form (BCNF). How does it differ from 3NF?',
    answer: `A relation <strong>R</strong> is in <strong>Boyce-Codd Normal Form (BCNF)</strong> if, for every non-trivial functional dependency <strong>X &rarr; Y</strong>, the left-hand side (<strong>X</strong>) is a **super key** of <strong>R</strong>.<br/><br/>
    <strong>Core Distinctions from 3NF:</strong>
    <ul class="list-disc pl-5 mt-1 space-y-1">
      <li>Under <strong>3NF</strong>, a dependency <strong>X &rarr; Y</strong> is allowed if <strong>X</strong> is a super key <em>OR</em> <strong>Y</strong> is a prime attribute.</li>
      <li><strong>BCNF</strong> eliminates the prime-attribute exception. BCNF is stricter than 3NF, ensuring that non-superkey determinants are completely decomposed, resolving overlapping key redundancies.</li>
    </ul>`,
    keywords: ['BCNF', '3NF', 'Super key', 'Prime attribute', 'Overlapping keys'],
    markingScheme: ['BCNF definition: 1 Mark', 'Comparison highlighting 3NF prime attribute exception: 1 Mark']
  },
  {
    id: 'u2_q4',
    unitId: 2,
    unitName: 'Database Design & SQL',
    type: '2marks',
    question: 'Explain the difference between DELETE, TRUNCATE, and DROP SQL commands.',
    answer: `<div class="overflow-x-auto mt-1">
      <table class="min-w-full text-xs divide-y divide-gray-200 border border-gray-100 font-sans">
        <thead class="bg-gray-50 text-gray-700">
          <tr>
            <th class="px-2 py-1 text-left">Feature</th>
            <th class="px-2 py-1 text-left">DELETE</th>
            <th class="px-2 py-1 text-left">TRUNCATE</th>
            <th class="px-2 py-1 text-left">DROP</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100 text-gray-600">
          <tr>
            <td class="px-2 py-1 bg-gray-50/50 font-medium font-mono text-[10px]">Type</td>
            <td class="px-2 py-1">DML commands.</td>
            <td class="px-2 py-1">DDL commands.</td>
            <td class="px-2 py-1">DDL commands.</td>
          </tr>
          <tr>
            <td class="px-2 py-1 bg-gray-50/50 font-medium font-mono text-[10px]">Operation</td>
            <td class="px-2 py-1">Removes specific rows (can use <code>WHERE</code> clauses).</td>
            <td class="px-2 py-1">Removes all table tuples immediately. Retains structure.</td>
            <td class="px-2 py-1">Deletes table structure and all internal records entirely.</td>
          </tr>
          <tr>
            <td class="px-2 py-1 bg-gray-50/50 font-medium font-mono text-[10px]">Transaction</td>
            <td class="px-2 py-1">Slower. Generates undo logs; supports ROLLBACK.</td>
            <td class="px-2 py-1">Extremely fast. Minimal logging; no rollback.</td>
            <td class="px-2 py-1">Permanent. Instantly drops schema space from directory.</td>
          </tr>
        </tbody>
      </table>
    </div>`,
    keywords: ['DELETE', 'TRUNCATE', 'DROP', 'DDL', 'DML'],
    markingScheme: ['Accurate distinctions listed under DDL/DML, Speed, and logging structure: 2 Marks']
  },
  {
    id: 'u2_q5',
    unitId: 2,
    unitName: 'Database Design & SQL',
    type: '2marks',
    question: 'What are SQL Triggers? State their primary syntax outline.',
    answer: `An <strong>SQL Trigger</strong> is a database object that automatically runs in response to a specific modification event (such as <code>INSERT</code>, <code>UPDATE</code>, or <code>DELETE</code>) on a table.<br/><br/>
    <strong>Syntax Skeleton Outline:</strong>
    <span class="font-mono text-[10px] text-blue-800 bg-blue-50/60 block mt-1 p-1 rounded">
      CREATE TRIGGER name <br/>
      BEFORE | AFTER  INSERT | UPDATE | DELETE ON Table_Ref<br/>
      FOR EACH ROW<br/>
      BEGIN ... END;
    </span>`,
    keywords: ['Trigger', 'SQL Triggers', 'Trigger syntax', 'Active database'],
    markingScheme: ['Definition of Triggers: 1 Mark', 'Correct base trigger query template: 1 Mark']
  },
  {
    id: 'u2_q6',
    unitId: 2,
    unitName: 'Database Design & SQL',
    type: '2marks',
    question: 'What is a referential integrity constraint? Give an SQL example.',
    answer: `A <strong>Referential Integrity Constraint</strong> is a structural rule stating that a value in a table’s child column (designated as the **Foreign Key**) must exist in the primary key column of the parent table.<br/><br/>
    <strong>SQL Example:</strong>
    <span class="font-mono text-[10px] text-blue-800 bg-blue-50/60 block mt-1 p-1 rounded">
      CREATE TABLE Student (<br/>
      &nbsp;&nbsp;id INT PRIMARY KEY,<br/>
      &nbsp;&nbsp;dept_id INT,<br/>
      &nbsp;&nbsp;FOREIGN KEY (dept_id) REFERENCES Department(id)<br/>
      &nbsp;&nbsp;ON DELETE CASCADE<br/>
      );
    </span>`,
    keywords: ['Referential Integrity', 'Foreign Key', 'Cascade'],
    markingScheme: ['Referential Integrity definition: 1 Mark', 'Correct foreign key creation statement: 1 Mark']
  },
  {
    id: 'u2_q7',
    unitId: 2,
    unitName: 'Database Design & SQL',
    type: '13marks',
    question: 'Explain the normalization process from 1NF through BCNF with suitable relational examples and normalization steps.',
    answer: `<strong>Normalization</strong> is a systematic relational design approach that decomposes tables to minimize data redundancy and prevent anomalies (Insertion, Update, and Deletion).

    <h4 class="font-semibold text-gray-805 mt-2.5 text-sm">1. First Normal Form (1NF)</h4>
    <p>Rule: Columns must contain atomic values. No repeating arrays/comma lists allowed.</p>
    <div class="p-2 border bg-red-50/30 rounded mt-1">
      <strong class="text-xs text-red-800">Unnormalized File Map</strong>: <code>Emp_Skills(ID, Name, Skills)</code> -> <code>[E01, Alice, "Java, SQL"]</code>
    </div>
    <div class="p-2 border bg-green-50/30 rounded mt-1">
      <strong class="text-xs text-green-800">1NF Conversion Model</strong>: Split row entry elements to produce atomic rows:
      <ul class="list-disc pl-5 font-mono text-[10px] mt-1 text-slate-700">
        <li>Row 1: [E01, Alice, Java]</li>
        <li>Row 2: [E01, Alice, SQL]</li>
      </ul>
    </div>

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">2. Second Normal Form (2NF)</h4>
    <p>Rule: Must be in 1NF, and must have <strong>no partial dependencies</strong> (every non-prime attribute must depend on the <em>entire</em> candidate key).</p>
    <div class="p-2 border bg-red-50/30 rounded mt-1">
      <strong class="text-xs text-red-800">Violating System</strong>: <code>Works(<u>Emp_ID, Project_No</u>, Hours, Project_Loc)</code><br/>
      Functional Dependencies: <code>Emp_ID, Project_No → Hours</code> but <code>Project_No → Project_Loc</code> (Project_Loc depends only on a subset of the candidate key).
    </div>
    <div class="p-2 border bg-green-50/30 rounded mt-1">
      <strong class="text-xs text-green-800">2NF Normal Decomposition</strong>: Split into distinct tables:
      <span class="block font-mono text-[10px] mt-1 text-slate-700">
        - Table A: Works_Registry(<u>Emp_ID, Project_No</u>, Hours)<br/>
        - Table B: Project_Registry(<u>Project_No</u>, Project_Loc)
      </span>
    </div>

    <h4 class="font-semibold text-gray-850 mt-3 text-sm">3. Third Normal Form (3NF)</h4>
    <p>Rule: Must be in 2NF, and must have <strong>no transitive dependencies</strong> (non-prime attributes cannot be determined by other non-prime attributes).</p>
    <div class="p-2 border bg-red-50/30 rounded mt-1">
      <strong class="text-xs text-red-800">Violating System</strong>: <code>Staff(<u>Emp_ID</u>, Name, Dept_ID, Dept_Name)</code><br/>
      Functional Dependencies: <code>Emp_ID → Dept_ID</code> and <code>Dept_ID → Dept_Name</code> (So, transitive dependency: <code>Emp_ID → Dept_Name</code> exists).
    </div>
    <div class="p-2 border bg-green-50/30 rounded mt-1">
      <strong class="text-xs text-green-800">3NF Normal Decomposition</strong>:
      <span class="block font-mono text-[10px] mt-1 text-slate-700">
        - Table A: Emp_Details(<u>Emp_ID</u>, Name, Dept_ID)<br/>
        - Table B: Dept_Directory(<u>Dept_ID</u>, Dept_Name)
      </span>
    </div>`,
    keywords: ['Normalization', '1NF', '2NF', '3NF', 'BCNF', 'Partial Dependency', 'Transitive Dependency'],
    markingScheme: [
      'Core definitions of 1NF, 2NF, 3NF and BCNF with rules: 6 Marks',
      'Realistic relational violation cases and decomposition solutions: 7 Marks'
    ]
  },
  {
    id: 'u2_q8',
    unitId: 2,
    unitName: 'Database Design & SQL',
    type: '13marks',
    question: 'Examine Joins in SQL. Explain cross joins, inner joins, left, right, full outer joins, and self joins with clear schemas and examples.',
    answer: `<strong>Joins</strong> in SQL allow developers to link columns across different tables by querying matching key pairs.

    <h4 class="font-semibold text-gray-805 mt-2.5 text-sm">Base Tables</h4>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-2 text-[10.5px]">
      <div class="p-3 border border-white/10 bg-slate-950/60 rounded-xl font-mono text-slate-300 overflow-x-auto block w-full no-scrollbar">
        <strong>Table A: EMP</strong><br/>
        Emp_ID | Name  | Dept_ID<br/>
        101    | Alan  | D1<br/>
        102    | Sarah | D2<br/>
        103    | James | NULL
      </div>
      <div class="p-3 border border-white/10 bg-slate-950/60 rounded-xl font-mono text-slate-300 overflow-x-auto block w-full no-scrollbar">
        <strong>Table B: DEPT</strong><br/>
        Dept_ID | Dept_Name<br/>
        D1      | IT<br/>
        D2      | HR<br/>
        D3      | Finance
      </div>
    </div>

    <h4 class="font-semibold text-gray-805 mt-2.5 text-sm">Join Types and SQL Statements</h4>
    <ul class="list-decimal pl-5 space-y-3 mt-1.5 text-xs">
      <li>
        <strong>1. Inner Join (Returns records matching both sides):</strong>
        <span class="font-mono text-blue-800 block mt-0.5 bg-blue-50/50 p-1 rounded">
          SELECT EMP.Name, DEPT.Dept_Name FROM EMP INNER JOIN DEPT ON EMP.Dept_ID = DEPT.Dept_ID;
        </span>
        <div class="text-[10px] text-gray-600 block mt-0.5">Output: [Alan, IT], [Sarah, HR]</div>
      </li>
      <li>
        <strong>2. Left Outer Join (Returns matches, plus unmatched rows from the LEFT table):</strong>
        <span class="font-mono text-blue-800 block mt-0.5 bg-blue-50/50 p-1 rounded">
          SELECT EMP.Name, DEPT.Dept_Name FROM EMP LEFT JOIN DEPT ON EMP.Dept_ID = DEPT.Dept_ID;
        </span>
        <div class="text-[10px] text-gray-600 block mt-0.5">Output: [Alan, IT], [Sarah, HR], [James, NULL]</div>
      </li>
      <li>
        <strong>3. Right Outer Join (Returns matches, plus unmatched rows from the RIGHT table):</strong>
        <span class="font-mono text-blue-800 block mt-0.5 bg-blue-50/50 p-1 rounded">
          SELECT EMP.Name, DEPT.Dept_Name FROM EMP RIGHT JOIN DEPT ON EMP.Dept_ID = DEPT.Dept_ID;
        </span>
        <div class="text-[10px] text-gray-600 block mt-0.5">Output: [Alan, IT], [Sarah, HR], [NULL, Finance]</div>
      </li>
      <li>
        <strong>4. Self Join (A table joined with itself to model hierarchies):</strong>
        <span class="font-mono text-blue-800 block mt-0.5 bg-blue-50/50 p-1 rounded">
          SELECT E.Name AS Emp, M.Name AS Manager FROM Employee E, Employee M WHERE E.Mgr_ID = M.ID;
        </span>
      </li>
    </ul>`,
    keywords: ['Joins', 'Inner Join', 'Outer Join', 'Left Join', 'Self Join', 'SQL'],
    markingScheme: [
      'Describing the various join typologies: 5 Marks',
      'Realistic base datasets and SQL commands: 4 Marks',
      'Accurate dataset output listings: 4 Marks'
    ]
  },
  {
    id: 'u2_q9',
    unitId: 2,
    unitName: 'Database Design & SQL',
    type: '13marks',
    question: 'Discuss advanced SQL constructs. Explain Views, Stored Procedures, and Functions with syntactical definitions and clear examples.',
    answer: `Modern database engines allow encapsulation of queries and business logic inside database-resident components.

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">1. Views (Virtual Tables)</h4>
    <p class="text-xs">A view is a virtual table that derives its dataset on-the-fly from a underlying base query. It enhances query security by masking sensitive columns.</p>
    <div class="p-3.5 border border-white/10 bg-slate-950/60 rounded-xl mt-1.5 overflow-x-auto block w-full no-scrollbar">
      <span class="font-mono text-[10.5px] text-blue-300 block">
        CREATE VIEW CSE_Staff AS<br/>
        SELECT ID, Name, Email FROM Teacher WHERE Dept = 'CSE';
      </span>
    </div>

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">2. Stored Procedures</h4>
    <p class="text-xs">Stored Procedures are pre-compiled arrays of SQL and procedural queries stored in the database. They can receive input and output variables, and enforce sequential transaction routines.</p>
    <div class="p-3.5 border border-white/10 bg-slate-950/60 rounded-xl mt-1.5 overflow-x-auto block w-full no-scrollbar">
      <span class="font-mono text-[10.5px] text-blue-300 block">
        CREATE PROCEDURE GiveBonus(IN dept VARCHAR(20), IN bonus_val INT)<br/>
        BEGIN<br/>
        &nbsp;&nbsp;UPDATE Payroll SET Salary = Salary + bonus_val<br/>
        &nbsp;&nbsp;WHERE Staff_ID IN (SELECT ID FROM Staff WHERE Dept = dept);<br/>
        END;
      </span>
    </div>

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">3. Stored Functions</h4>
    <p class="text-xs">Functions are similar to procedures but they **MUST** return a singular scalar value. They are invoked directly within standard SQL queries (e.g., inside <code>SELECT</code> blocks).</p>
    <div class="p-3.5 border border-white/10 bg-slate-950/60 rounded-xl mt-1.5 overflow-x-auto block w-full no-scrollbar">
      <span class="font-mono text-[10.5px] text-blue-300 block">
        CREATE FUNCTION CalculateTax(sal DOUBLE) RETURNS DOUBLE<br/>
        DETERMINISTIC<br/>
        BEGIN<br/>
        &nbsp;&nbsp;RETURN sal * 0.15;<br/>
        END;
      </span>
    </div>`,
    keywords: ['Views', 'Stored Procedures', 'Functions', 'DETERMINISTIC', 'SQL programming'],
    markingScheme: [
      'Explaining Views under metadata, security, and creation syntax: 4 Marks',
      'Stored Procedures structure with example and inputs: 4 Marks',
      'Stored Functions syntax, Return requirements, and comparative differences: 5 Marks'
    ]
  },
  {
    id: 'u2_q10',
    unitId: 2,
    unitName: 'Database Design & SQL',
    type: '15marks',
    question: 'Trace the decomposition process of relation schema R(A, B, C, D, E, F) with a set of FDs. Validate lossless join decomposition and dependency preservation steps.',
    answer: `Let's perform standard relational normalization with analytical validation.

    <h4 class="font-semibold text-gray-800 mt-2.5 text-sm">1. Problem Definition</h4>
    Relation Schema: <strong>R(A, B, C, D, E, F)</strong><br/>
    Functional Dependencies (<strong>F</strong>):
    <ul class="list-disc pl-5 mt-1.5 font-mono text-[10.5px] text-blue-300 bg-slate-950/60 p-3 rounded-xl border border-white/10">
      <li>FD1: A &rarr; B</li>
      <li>FD2: C &rarr; D</li>
      <li>FD3: A, C &rarr; E, F</li>
    </ul>

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">2. Compute Candidate Keys</h4>
    <p class="text-xs">Let's check attribute closures:</p>
    <ul class="list-disc pl-5 text-xs mt-1.5 space-y-1">
      <li>Attribute combination <strong>(AC)<sup>+</sup></strong> = {A, C, B, D, E, F} = <strong>R</strong>.</li>
      <li>No subset of {A, C} can define <strong>R</strong>, as <strong>A<sup>+</sup></strong> = {A, B} and <strong>C<sup>+</sup></strong> = {C, D}.</li>
      <li>Therefore, <strong>{A, C}</strong> is the unique <strong>Candidate Key</strong>.</li>
    </ul>

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">3. Check 2NF Validity and Decomposition</h4>
    <p class="text-xs">A partial dependency exists if a non-prime attribute depends on a subset of the candidate key (either only <strong>A</strong> or only <strong>C</strong>).</p>
    <ul class="list-disc pl-5 text-xs mt-1.5 space-y-1">
      <li>In <strong>A &rarr; B</strong>, the non-prime attribute <strong>B</strong> depends on subset <strong>A</strong>. This is a <strong>partial dependency</strong>, violating 2NF.</li>
      <li>In <strong>C &rarr; D</strong>, the non-prime attribute <strong>D</strong> depends on subset <strong>C</strong>. This is also a <strong>partial dependency</strong>.</li>
    </ul>
    <p class="text-xs font-semibold mt-2.5">Decomposition into 2NF relations:</p>
    <div class="p-3 border border-white/10 bg-slate-950/60 rounded-xl mt-1.5 font-mono text-[10.5px] space-y-1.5 text-slate-300">
      <div><strong>R<sub>1</sub>(A, B)</strong> with FD: A &rarr; B (Key: A)</div>
      <div><strong>R<sub>2</sub>(C, D)</strong> with FD: C &rarr; D (Key: C)</div>
      <div><strong>R<sub>3</sub>(A, C, E, F)</strong> with FD: A, C &rarr; E, F (Key: {A, C})</div>
    </div>

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">4. Lossless-Join Decomposition Validation</h4>
    <blockquote class="border-l-4 border-blue-500/30 pl-3 bg-slate-950/40 text-xs italic mt-1.5 text-slate-400 py-1 rounded-r-lg">
      Chase Method Rules: A join of relations R1 &#8904; R2 &#8904; R3 is lossless if the intersection of attributes of joined paths contains a candidate key of at least one of those relations.
    </blockquote>
    <ul class="list-disc pl-5 text-xs space-y-1.5 mt-1.5">
      <li>R<sub>1</sub> &cap; R<sub>3</sub> = {A}. Since A is the primary key of R<sub>1</sub> (A &rarr; B), this join is lossless.</li>
      <li>(R<sub>1</sub> &cup; R<sub>3</sub>) &cap; R<sub>2</sub> = {A, B, C, E, F} &cap; {C, D} = {C}. Since C is the primary key of R<sub>2</sub> (C &rarr; D), this join is lossless.</li>
      <li>Therefore, the decomposition is guaranteed to be <strong>lossless</strong>.</li>
    </ul>

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">5. Dependency Preservation Analysis</h4>
    <p class="text-xs leading-relaxed mt-1">
      Let's compile the functional dependencies (<strong>F<sub>i</sub></strong>) of the split tables to verify if all original dependencies (<strong>F</strong>) can be recovered:<br/>
      <strong>F<sub>1</sub></strong> = {A &rarr; B}, <strong>F<sub>2</sub></strong> = {C &rarr; D}, and <strong>F<sub>3</sub></strong> = {AC &rarr; EF}.<br/>
      The union of these is <strong>F<sub>1</sub> &cup; F<sub>2</sub> &cup; F<sub>3</sub></strong> = {A &rarr; B, C &rarr; D, AC &rarr; EF} = <strong>F</strong>.<br/>
      Since the original dependency set is preserved, this decomposition is <strong>dependency-preserving</strong>.
    </p>`,
    keywords: ['Decomposition', 'Lossless join', 'Dependency preservation', 'Attribute closure', 'Chase method'],
    markingScheme: [
      'Attribute closure and Candidate Key calculation: 4 Marks',
      'Step-by-step 2NF/3NF Decomposition steps with FDs: 5 Marks',
      'Lossless Join analytical validation: 3 Marks',
      'Dependency Preservation validation check: 3 Marks'
    ]
  },
  {
    id: 'u2_q11',
    unitId: 2,
    unitName: 'Database Design & SQL',
    type: '15marks',
    question: 'Consider an Employee-Works database schema. Write comprehensive SQL queries demonstrating nested queries, correlated subqueries, complex string operations, aggregations, and outer joins.',
    answer: `Let's use the following database schema representing corporate employment:
    
    <div class="p-3 border border-white/10 rounded-xl bg-slate-950/60 font-mono text-[10.5px] space-y-1.5 text-slate-300 overflow-x-auto block w-full no-scrollbar">
      <div><strong>EMPLOYEE</strong>(<u>Emp_No</u>, Emp_Name, Job_Title, Salary, Dept_No, Manager_No)</div>
      <div><strong>DEPARTMENT</strong>(<u>Dept_No</u>, Dept_Name, Loc_ID)</div>
      <div><strong>WORKS_ON</strong>(<u>Emp_No, Project_No</u>, Hours_Worked)</div>
    </div>

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">1. Query 1: Nested Subquery</h4>
    <mark class="bg-amber-500/10 border border-amber-500/15 text-amber-300 text-[10px] font-mono px-2.5 py-1.5 rounded-lg block my-1.5 leading-normal">Task: Retrieve employees whose salaries are higher than the average salary of departments in location 101.</mark>
    <div class="p-3 border border-white/10 bg-slate-950/60 rounded-xl font-mono text-[10.5px] text-blue-300 overflow-x-auto block w-full no-scrollbar">
      SELECT Emp_Name, Salary FROM EMPLOYEE<br/>
      WHERE Salary > (<br/>
      &nbsp;&nbsp;SELECT AVG(Salary) FROM EMPLOYEE<br/>
      &nbsp;&nbsp;WHERE Dept_No IN (SELECT Dept_No FROM DEPARTMENT WHERE Loc_ID = 101)<br/>
      );
    </div>

    <h4 class="font-semibold text-gray-805 mt-4 text-sm">2. Query 2: Correlated Subquery</h4>
    <mark class="bg-amber-500/10 border border-amber-500/15 text-amber-300 text-[10px] font-mono px-2.5 py-1.5 rounded-lg block my-1.5 leading-normal">Task: Identify employees who earn more than the average salary of their respective departments.</mark>
    <div class="p-3 border border-white/10 bg-slate-950/60 rounded-xl font-mono text-[10.5px] text-blue-300 overflow-x-auto block w-full no-scrollbar">
      SELECT E1.Emp_Name, E1.Salary, E1.Dept_No<br/>
      FROM EMPLOYEE E1<br/>
      WHERE E1.Salary > (<br/>
      &nbsp;&nbsp;SELECT AVG(E2.Salary) FROM EMPLOYEE E2<br/>
      &nbsp;&nbsp;WHERE E1.Dept_No = E2.Dept_No<br/>
      );
    </div>

    <h4 class="font-semibold text-gray-805 mt-4 text-sm">3. Query 3: Multi-column Grouping with HAVING and Nested Joins</h4>
    <mark class="bg-amber-500/10 border border-amber-500/15 text-amber-300 text-[10px] font-mono px-2.5 py-1.5 rounded-lg block my-1.5 leading-normal">Task: Display the departments with more than five employees, showing the department name and total hours worked on assigned projects.</mark>
    <div class="p-3 border border-white/10 bg-slate-950/60 rounded-xl font-mono text-[10.5px] text-blue-300 overflow-x-auto block w-full no-scrollbar">
      SELECT D.Dept_Name, COUNT(E.Emp_No) AS Emp_Count, SUM(W.Hours_Worked) AS Total_Hours<br/>
      FROM DEPARTMENT D<br/>
      JOIN EMPLOYEE E ON D.Dept_No = E.Dept_No<br/>
      LEFT JOIN WORKS_ON W ON E.Emp_No = W.Emp_No<br/>
      GROUP BY D.Dept_No, D.Dept_Name<br/>
      HAVING COUNT(E.Emp_No) > 5;
    </div>`,
    keywords: ['Nested Query', 'Correlated Subquery', 'GROUP BY', 'HAVING clause', 'Outer Join', 'SQL Exercises'],
    markingScheme: [
      'Subquery definition and Nested Query solution: 5 Marks',
      'Correlated Subquery explanation and correlated logic trace: 5 Marks',
      'Complex join grouping, having parameters matching query constraints: 5 Marks'
    ]
  },

  // ==================== UNIT III ====================
  {
    id: 'u3_q1',
    unitId: 3,
    unitName: 'Transactions',
    type: '2marks',
    question: 'Define Transaction. Mention the ACID properties and their roles.',
    answer: `A <strong>Transaction</strong> is a sequence of database operations performed as a single logical unit of work. Relational engines enforce ACID properties to guarantee consistency:
    <ul class="list-disc pl-5 mt-1 text-xs space-y-1">
      <li><strong>Atomicity (All-or-Nothing):</strong> Either all transaction steps complete, or the database rolls back to the initial state on failure. Managed by the *Recovery Manager*.</li>
      <li><strong>Consistency:</strong> The database must transition from one valid consistent state to another, maintaining all schema constraints.</li>
      <li><strong>Isolation (Concurrency control):</strong> Execution states are kept isolated, preventing concurrent tasks from reading dirty, uncommitted values. Managed by the *Concurrency Manager*.</li>
      <li><strong>Durability:</strong> Once committed, updates persist even during immediate power grid or hardware failure. Managed by the *Log Recovery Manager*.</li>
    </ul>`,
    keywords: ['Transaction', 'ACID', 'Atomicity', 'Consistency', 'Isolation', 'Durability'],
    markingScheme: ['Transaction definition: 1 Mark', 'Explaining the 4 ACID terms with roles: 1 Mark']
  },
  {
    id: 'u3_q2',
    unitId: 3,
    unitName: 'Transactions',
    type: '2marks',
    question: 'Sketch the state transition diagram of a transaction. Briefly define its states.',
    answer: `During execution, a database transaction moves through several states:
    <div class="p-4 my-2 border border-white/10 bg-slate-950/60 rounded-xl text-slate-350 font-mono text-[10.5px] overflow-x-auto block w-full no-scrollbar leading-relaxed">
       [ Active ] ---> (Read/Write operations)<br/>
           |<br/>
           v  (Operations completed)<br/>
       [ Partially Committed ] ---> (Flushing cache blocks) ---> [ Committed ] (Commit logged)<br/>
           |<br/>
           | (System crash / abort trigger)<br/>
           v<br/>
       [ Failed ] ------------> (Undone modifications) -------> [ Aborted ] (Database restored)
    </div>`,
    keywords: ['Transaction life-cycle', 'Partially Committed', 'Aborted', 'System recovery'],
    markingScheme: ['State diagram sketch: 1 Mark', 'Briefly explaining states (Active, Failed, Committed): 1 Mark']
  },
  {
    id: 'u3_q3',
    unitId: 3,
    unitName: 'Transactions',
    type: '2marks',
    question: 'Differentiate between conflict serializability and view serializability.',
    answer: `The methods for checking serial executions differ in precision:
    <ul class="list-disc pl-5 mt-1 text-xs space-y-1">
      <li><strong>Conflict Serializability:</strong> A schedule is conflict serializable if it is conflict equivalent to some serial schedule. Conflict equivalence is determined by resolving non-conflicting actions using *Precedence Graphs*. If there are no cycles in the graph, the schedule is conflict serializable.</li>
      <li><strong>View Serializability:</strong> A schedule is view serializable if it is view equivalent to some serial schedule. View serializability is a broader concept that handles **blind writes** (transactions writing without reading). All conflict serializable schedules are view serializable, but not vice versa.</li>
    </ul>`,
    keywords: ['Conflict serializable', 'View serializable', 'Precedence Graph', 'Blind write'],
    markingScheme: ['Conflict Serializability definition: 1 Mark', 'View Serializability and blind writes detail: 1 Mark']
  },
  {
    id: 'u3_q4',
    unitId: 3,
    unitName: 'Transactions',
    type: '2marks',
    question: 'What is a deadlock? State the methods to resolve transaction deadlocks.',
    answer: `A <strong>Deadlock</strong> is a system state where two or more transactions are in a wait-loop, each holding locks needed by other transactions while waiting for locks held by them.<br/><br/>
    <strong>Methods of Resolution:</strong>
    <ul class="list-disc pl-5 text-xs">
      <li><strong>Deadlock Prevention:</strong> Uses timestamp-based schemes like **Wait-Die** (older waits, younger dies) or **Wound-Wait** (older wounds/preempts younger, younger waits).</li>
      <li><strong>Deadlock Detection & Recovery:</strong> Allows deadlocks to occur, continuously checks the Wait-For Graph (WFG) for cycles, and rolls back a selected "victim" transaction on cycle detection.</li>
    </ul>`,
    keywords: ['Deadlock', 'Wait-Die', 'Wound-Wait', 'Wait-for graph'],
    markingScheme: ['Deadlock definition: 1 Mark', 'Detail of Prevention and Detection schemes: 1 Mark']
  },
  {
    id: 'u3_q5',
    unitId: 3,
    unitName: 'Transactions',
    type: '2marks',
    question: 'Describe lock-based 2-Phase Locking (2PL) protocol rules.',
    answer: `The <strong>2-Phase Locking Protocol (2PL)</strong> divides transaction locking into two distinct operational phases to guarantee serializability:
    <ol class="list-decimal pl-5 mt-1 text-xs space-y-1">
      <li><strong>Growing Phase:</strong> The transaction can acquire fresh locks (Shared or Exclusive) but cannot release existing ones.</li>
      <li><strong>Shrinking Phase:</strong> The transaction can release locks but cannot acquire new ones.</li>
    </ol>
    <em>A transaction cannot acquire a new lock once it releases its first lock!</em>`,
    keywords: ['2PL', 'Growing phase', 'Shrinking phase', 'Locks'],
    markingScheme: ['Definition of 2PL with its phases: 2 Marks']
  },
  {
    id: 'u3_q6',
    unitId: 3,
    unitName: 'Transactions',
    type: '2marks',
    question: 'What is a cascading rollback? How does Strict 2PL prevent it?',
    answer: `A <strong>Cascading Rollback</strong> occurs when the failure of a transaction forces several uncommitted dependent transactions to roll back together, because they read dirty values modified by the failed transaction.<br/><br/>
    <strong>Strict 2PL Prevention:</strong> Under **Strict 2PL**, transactions must hold all acquired **Exclusive (X) locks** until they commit or abort. This ensures no other transaction can read uncommitted updates, preventing dirty reads and Cascading Rollbacks.`,
    keywords: ['Cascading rollback', 'Strict 2PL', 'Exclusive lock', 'Dirty read'],
    markingScheme: ['Cascading rollback definition: 1 Mark', 'Strict 2PL lock rules: 1 Mark']
  },
  {
    id: 'u3_q7',
    unitId: 3,
    unitName: 'Transactions',
    type: '13marks',
    question: 'Explain the Lock-Based Concurrency Control protocols. Differentiate between basic 2PL, Strict 2PL, and Rigorous 2PL with schedule examples.',
    answer: `<strong>Lock-Based Protocols</strong> use locking schemes to control access to database items, preventing concurrent operations from creating inconsistencies.

    <h4 class="font-semibold text-gray-805 mt-2.5 text-sm">1. Basic Two-Phase Locking (2PL)</h4>
    <p class="text-xs">Divides lock management into a growing phase (locking allows shared and exclusive lock requests) and a shrinking phase (only lock releases are allowed). Basic 2PL guarantees serializability but remains prone to cascading rollbacks.</p>

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">2. Strict Two-Phase Locking (Strict 2PL)</h4>
    <p class="text-xs">Adds a strict rule to basic 2PL: All **Exclusive (Write) Locks** acquired by a transaction must be held until it officially commits or aborts.</p>
    <div class="p-2 border bg-blue-50/25 rounded mt-1 font-mono text-[9px] leading-tight">
      -- STRICT 2PL TIMELINE EXAMPLE --<br/>
      Tx 1: Lock-X(A) -> Write(A) -> [Locks Held] -> Commit -> Release(A) [Locks safe from dirty reads]
    </div>

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">3. Rigorous Two-Phase Locking (Rigorous 2PL)</h4>
    <p class="text-xs">The strictest locking scheme. It requires **ALL locks** (both Shared and Exclusive) to be held until the transaction commits or aborts. Releasing any lock prior to a commit is forbidden.</p>

    <h4 class="font-semibold text-gray-805 mt-4 text-sm">4. Lock Protocol Comparison</h4>
    <div class="overflow-x-auto mt-2">
      <table class="min-w-full text-xs font-sans border divide-y divide-gray-200">
        <thead class="bg-gray-100 font-medium">
          <tr>
            <th class="px-2 py-1 text-left">Protocol</th>
            <th class="px-2 py-1 text-left">Guarantees Serializability?</th>
            <th class="px-2 py-1 text-left">Ensures Cascades-free Schedule?</th>
            <th class="px-2 py-1 text-left">Locks Release Rules</th>
          </tr>
        </thead>
        <tbody class="divide-y text-gray-600">
          <tr>
            <td class="px-2 py-1 font-mono text-[10px]">Basic 2PL</td>
            <td class="px-2 py-1">Yes</td>
            <td class="px-2 py-1">No</td>
            <td class="px-2 py-1">Releases can start voluntarily at the beginning of the shrinking phase.</td>
          </tr>
          <tr>
            <td class="px-2 py-1 font-mono text-[10px]">Strict 2PL</td>
            <td class="px-2 py-1">Yes</td>
            <td class="px-2 py-1">Yes</td>
            <td class="px-2 py-1">Exclusive (X) locks held until system Commit.</td>
          </tr>
          <tr>
            <td class="px-2 py-1 font-mono text-[10px]">Rigorous 2PL</td>
            <td class="px-2 py-1">Yes</td>
            <td class="px-2 py-1">Yes</td>
            <td class="px-2 py-1">All locks (Shared and Exclusive) held until Commit.</td>
          </tr>
        </tbody>
      </table>
    </div>`,
    keywords: ['2PL', 'Strict 2PL', 'Rigorous 2PL', 'Concurrency Control comparison', 'Lock table'],
    markingScheme: [
      'Basic 2PL rules and phases with serializability analysis: 4 Marks',
      'Strict and Rigorous 2PL description with dirty read comparisons: 5 Marks',
      'Structural comparison matrix with locking rules: 4 Marks'
    ]
  },
  {
    id: 'u3_q8',
    unitId: 3,
    unitName: 'Transactions',
    type: '13marks',
    question: 'Compare Timestamp-based concurrency control and Validation-based (Optimistic) concurrency control protocols.',
    answer: `When concurrency conflict rates are low, locking overhead can degrade system performance. Alternative non-locking protocols optimize transaction throughput:

    <h4 class="font-semibold text-gray-805 mt-2 text-sm">1. Timestamp-Ordering Protocol</h4>
    <p class="text-xs">Assigns a unique monotonic timestamp <strong>TS(T<sub>i</sub>)</strong> to each transaction on startup. Every database item Q maintains two timestamps: <strong>W_TS(Q)</strong> (largest commit-write timestamp) and <strong>R_TS(Q)</strong> (largest read timestamp).</p>
    <ul class="list-disc pl-5 text-xs mt-1.5 space-y-1">
      <li><strong>Read Rule:</strong> If <strong>T<sub>i</sub></strong> requests a Read(Q), and <strong>TS(T<sub>i</sub>) &lt; W_TS(Q)</strong>, the item was already updated by a younger transaction. <strong>T<sub>i</sub></strong> is rolled back. Otherwise, read succeeds, and <strong>R_TS(Q) = max(R_TS(Q), TS(T<sub>i</sub>))</strong>.</li>
      <li><strong>Write Rule:</strong> If <strong>T<sub>i</sub></strong> requests a Write(Q), and <strong>TS(T<sub>i</sub>) &lt; R_TS(Q)</strong>, a younger transaction is already reading Q. <strong>T<sub>i</sub></strong> is rolled back. If <strong>TS(T<sub>i</sub>)</strong> is also less than <strong>W_TS(Q)</strong>, <strong>T<sub>i</sub></strong> is attempting to write a stale value (Thomas Write Rule can sometimes ignore this, otherwise, roll back).</li>
    </ul>

    <h4 class="font-semibold text-gray-855 mt-3 text-sm">2. Validation-Based (Optimistic) Protocol</h4>
    <p class="text-xs">Assumes transaction conflicts are rare. It executes transactions without locking, validating conflicts only before final commits. The transaction lifespan is split into three phases:</p>
    <ol class="list-decimal pl-5 text-xs mt-1.5 space-y-1">
      <li><strong>Read Phase:</strong> Executes transaction updates inside local, temporary memory buffers.</li>
      <li><strong>Validation Phase:</strong> Checks if the transaction's changes conflict with updates from other concurrent transactions that have already committed. If conflicts are detected, the transaction is rolled back.</li>
      <li><strong>Write Phase:</strong> If validation succeeds, local buffer updates are permanently flushed to the database. If it fails, changes are discarded.</li>
    </ol>`,
    keywords: ['Timestamp Ordering Protocol', 'Validation Protocol', 'Optimistic Concurrency', 'Read phase', 'Validation phase'],
    markingScheme: [
      'Timestamp Ordering rules and Read/Write scenarios: 6 Marks',
      'Validation-Based Optimistic protocol with execution phases: 5 Marks',
      'Comparative evaluation summary: 2 Marks'
    ]
  },
  {
    id: 'u3_q9',
    unitId: 3,
    unitName: 'Transactions',
    type: '13marks',
    question: 'Detail the methods for Deadlock Prevention, Detection, and Recovery in a DBMS.',
    answer: `Managing transaction deadlocks involves balanced design choices:

    <h4 class="font-semibold text-gray-850 mt-3 text-sm">1. Deadlock Prevention Strategies</h4>
    <p class="text-xs">Prevention schemes assign startup timestamps to transactions to determine priority in conflict situations, avoiding circular waits:</p>
    <ul class="list-disc pl-5 text-xs mt-1.5 space-y-2">
      <li><strong>Wait-Die Scheme (Non-preemptive):</strong> If transaction <strong>T<sub>old</sub></strong> requests a resource held by <strong>T<sub>young</sub></strong>, <strong>T<sub>old</sub></strong> is allowed to wait. If <strong>T<sub>young</sub></strong> requests a resource held by <strong>T<sub>old</sub></strong>, <strong>T<sub>young</sub></strong> "dies" (aborts and restarts).</li>
      <li><strong>Wound-Wait Scheme (Preemptive):</strong> If <strong>T<sub>old</sub></strong> requests a resource held by <strong>T<sub>young</sub></strong>, <strong>T<sub>old</sub></strong> preempts <strong>T<sub>young</sub></strong> ("wounds" it, triggering an abort). If <strong>T<sub>young</sub></strong> requests a resource held by <strong>T<sub>old</sub></strong>, <strong>T<sub>young</sub></strong> is allowed to wait.</li>
    </ul>

    <h4 class="font-semibold text-gray-850 mt-3 text-sm">2. Deadlock Detection (Wait-For Graphs)</h4>
    <p class="text-xs">Allows deadlocks to occur, periodically checking for lock conflicts. The concurrency system maintains a <strong>Wait-For Graph (WFG)</strong>, where nodes represent active transactions and directed edges <strong>T<sub>1</sub> &rarr; T<sub>2</sub></strong> indicate T<sub>1</sub> is waiting for a lock held by T<sub>2</sub>.</p>
    <div class="p-3 border border-white/10 bg-slate-950/60 rounded-xl font-mono text-[10px] my-2 leading-relaxed text-slate-350 overflow-x-auto block w-full no-scrollbar">
      <span class="text-rose-400 font-extrabold">&mdash;&mdash; DEADLOCK PATH DETECTED &mdash;&mdash;</span><br/>
      T1 &mdash;(needs lock)&rarr; T2 &mdash;(needs lock)&rarr; T3 &mdash;(needs lock)&rarr; T1  <span class="text-amber-400 font-bold">[Cycle found: Deadlock exists!]</span>
    </div>

    <h4 class="font-semibold text-gray-850 mt-3 text-sm">3. Deadlock Recovery Steps</h4>
    <p class="text-xs">Once a cycle is detected, the database engine must restore system progress using these recovery steps:</p>
    <ul class="list-disc pl-5 text-xs space-y-1">
      <li><strong>Victim Selection:</strong> Roll back the transaction with the lowest cost (e.g., fewest updates, shortest execution duration) to minimize lost progress.</li>
      <li><strong>Rollback Strategy:</strong> Decide whether to perform a <strong>Total Rollback</strong> or a <strong>Partial Rollback</strong> to a safe savepoint.</li>
      <li><strong>Starvation Prevention:</strong> Ensure the same transaction is not repeatedly chosen as the deadlock victim by incrementing an age factor on each rollback.</li>
    </ul>`,
    keywords: ['Deadlock Prevention', 'Wait-die', 'Wound-wait', 'Wait-for graph', 'Victim selection'],
    markingScheme: [
      'Deadlock Prevention (Wait-die & Wound-wait details): 5 Marks',
      'Deadlock Detection with Wait-For Graph diagram explanation: 4 Marks',
      'Recovery steps (Victims, Rollback, Starvation schemes): 4 Marks'
    ]
  },
  {
    id: 'u3_q10',
    unitId: 3,
    unitName: 'Transactions',
    type: '15marks',
    question: 'Discuss Log-Based recovery subsystem techniques. Evaluate Deferred Database Update and Immediate Database Update recovery modifications with checkpoints.',
    answer: `The <strong>Recovery Manager</strong> coordinates transaction recovery to ensure Durability and Atomicity during system failures.

    <h4 class="font-semibold text-gray-800 mt-2.5 text-sm">1. The Role of the Transaction Log</h4>
    <p class="text-xs">All database updates must be written to stable secondary storage as log records before being flushed to database files. This is called the <strong>Write-Ahead Logging (WAL)</strong> protocol.</p>
    <div class="p-3 my-1.5 border border-white/10 bg-slate-950/60 font-mono text-[10px] text-slate-300 rounded-xl leading-relaxed">
      &lt;T1, Start&gt;<br/>
      &lt;T1, Acc_A, Old_Value: 1000, New_Value: 900&gt;<br/>
      &lt;T1, Commit&gt;
    </div>

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">2. Recovery Techniques: Deferred vs. Immediate Updates</h4>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-2.5 text-xs">
      <div class="p-3 border border-blue-500/20 rounded-xl bg-blue-500/5">
        <strong class="text-blue-300 block mb-1 font-sans">Deferred Updates (No-Undo/Redo)</strong>
        Updates are deferred and kept in local buffers until transaction commit, writing to the physical database only <em>after</em> the transaction is logged.
        <ul class="list-disc pl-4 mt-1 space-y-1 text-slate-400">
          <li><strong>Crash before commit:</strong> Ignore update entries. No ROLLBACK needed.</li>
          <li><strong>Crash after commit:</strong> Reapply write changes using REDO logs.</li>
        </ul>
      </div>
      <div class="p-3 border border-orange-500/20 rounded-xl bg-orange-500/5">
        <strong class="text-orange-300 block mb-1 font-sans">Immediate Updates (Undo/Redo)</strong>
        Allows concurrent operations to flush modified buffer pages directly to secondary disk storage before transaction commits.
        <ul class="list-disc pl-4 mt-1 space-y-1 text-slate-400">
          <li><strong>Crash before commit:</strong> Must reverse uncommited changes using UNDO logs.</li>
          <li><strong>Crash after commit:</strong> Redo updates using REDO logs to confirm durability.</li>
        </ul>
      </div>
    </div>

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">3. Optimizing Recovery with Checkpoints</h4>
    <p class="text-xs">Without checkpoints, the database engine must scan and replay the entire transaction log from the beginning of its history, which is slow and inefficient.</p>
    <div class="p-3 border border-dashed border-white/10 rounded-xl bg-slate-950/40 my-1 font-mono text-[10.5px] leading-relaxed text-slate-300">
      -- CHECKPOINT TRANSACTION FLOW --<br/>
      1. Write remaining cached dirty database blocks to disk.<br/>
      2. Write a &lt;Checkpoint L&gt; record to the log, listing all active transaction IDs (L).<br/>
      3. Safely flush the log buffer to storage.
    </div>
    <p class="text-xs text-gray-850 mt-1">
      During recovery, the engine only scans back to the latest checkpoint. Any transaction that committed before the checkpoint is already written to disk and can be ignored, significantly speeding up recovery.
    </p>`,
    keywords: ['Recovery Manager', 'Log-Based Recovery', 'Deferred Update', 'Immediate Update', 'Checkpoints', 'WAL'],
    markingScheme: [
      'Write-Ahead Logging (WAL) and log record structure: 3 Marks',
      'Deferred Update (No-Undo/Redo) mechanics and comparison: 4 Marks',
      'Immediate Update (Undo/Redo) mechanics and comparison: 4 Marks',
      'Checkpoint operations and crash recovery benefits: 4 Marks'
    ]
  },
  {
    id: 'u3_q11',
    unitId: 3,
    unitName: 'Transactions',
    type: '15marks',
    question: 'Evaluate if a given schedule has conflict serializability. Show the Precedence Graph testing method and trace a conflict-resolution example step-by-step.',
    answer: `Let's analyze a concurrent execution schedule step-by-step.

    <h4 class="font-semibold text-gray-800 mt-2.5 text-sm">1. Concept of Conflict Equivalency</h4>
    <p class="text-xs">Two actions in a schedule conflict if they belong to different transactions, access the same data item, and at least one of them is a <strong>Write</strong> operation.</p>
    <ul class="list-disc pl-5 text-xs font-mono my-1.5 space-y-1 text-slate-300">
      <li><strong>R<sub>i</sub>(A)</strong> and <strong>W<sub>j</sub>(A)</strong> conflict.</li>
      <li><strong>W<sub>i</sub>(A)</strong> and <strong>W<sub>j</sub>(A)</strong> conflict.</li>
      <li><strong>R<sub>i</sub>(A)</strong> and <strong>R<sub>j</sub>(A)</strong> do not conflict (read operations can run concurrently).</li>
    </ul>

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">2. Target Schedule (S)</h4>
    <div class="p-3 border font-mono text-xs border-white/10 bg-slate-950/60 text-slate-300 rounded-xl overflow-x-auto block w-full no-scrollbar leading-relaxed">
      Schedule S: <strong>R<sub>1</sub>(A); R<sub>2</sub>(A); W<sub>1</sub>(A); R<sub>2</sub>(B); W<sub>2</sub>(B); R<sub>1</sub>(B); W<sub>1</sub>(B)</strong>
    </div>

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">3. Constructing the Precedence Graph</h4>
    <ol class="list-decimal pl-5 text-xs space-y-1.5 mt-1.5">
      <li>
        <strong>Step A: Resolve interactions on A:</strong>
        <p>R<sub>2</sub>(A) occurs before W<sub>1</sub>(A). Since these actions conflict, this adds a directed edge: <strong>T<sub>2</sub> &rarr; T<sub>1</sub></strong>.</p>
      </li>
      <li>
        <strong>Step B: Resolve interactions on B:</strong>
        <p>W<sub>2</sub>(B) occurs before R<sub>1</sub>(B). Since this is a Write-Read conflict on the same item, this adds a directed edge: <strong>T<sub>2</sub> &rarr; T<sub>1</sub></strong> (reaffirming the edge).</p>
      </li>
    </ol>
    
    <div class="p-4 my-2 border border-white/10 bg-slate-950/60 rounded-xl text-slate-300 font-mono text-xs overflow-x-auto whitespace-pre block w-full no-scrollbar text-center">
         +======+                   +======+
         |  T2  |==================>|  T1  |   [Directed Graph contains NO cycle]
         +======+                   +======+
    </div>

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">4. Serializability Conclusion</h4>
    <p class="text-xs leading-relaxed">
      Since the precedence graph contains <strong>no directed cycles</strong>, the schedule is <strong>Conflict Serializable</strong>. The equivalent serial execution order of this schedule is <strong>T<sub>2</sub> &rarr; T<sub>1</sub></strong>.
    </p>`,
    keywords: ['Conflict serializability', 'Precedence Graph', 'Conflict operations', 'Directed Graph cycle'],
    markingScheme: [
      'Conflict rules and conflict operations definition: 3 Marks',
      'Target schedule analysis steps: 4 Marks',
      'Precedence Graph diagram representation: 4 Marks',
      'Equivalent serial schedule deduction: 4 Marks'
    ]
  },

  // ==================== UNIT IV ====================
  {
    id: 'u4_q1',
    unitId: 4,
    unitName: 'Implementation Techniques',
    type: '2marks',
    question: 'What is RAID? Briefly describe RAID levels 0, 1, and 5.',
    answer: `<strong>RAID (Redundant Array of Independent Disks)</strong> is a storage technology that combines multiple physical hard drives into a single logical unit to improve performance and data reliability.<br/><br/>
    <strong>Primary Levels:</strong>
    <ul class="list-disc pl-5 mt-1 text-xs space-y-1">
      <li><strong>RAID 0 (Data Striping):</strong> Blocks are striped across disks. Extremely fast, but offers **zero redundancy** (if one disk fails, all data is lost).</li>
      <li><strong>RAID 1 (Disk Mirroring):</strong> Duplicates data across duplicate disks. Offers high reliability, but at double the storage cost.</li>
      <li><strong>RAID 5 (Block-Interleaved Distributed Parity):</strong> Blocks are striped across three or more disks, with **parity bits** distributed dynamically. Can recover data if a single disk fails.</li>
    </ul>`,
    keywords: ['RAID', 'RAID 0', 'RAID 1', 'RAID 5', 'Striping', 'Mirroring'],
    markingScheme: ['RAID definition: 1 Mark', 'Explaining levels 0, 1, and 5 brief points: 1 Mark']
  },
  {
    id: 'u4_q2',
    unitId: 4,
    unitName: 'Implementation Techniques',
    type: '2marks',
    question: 'Differentiate between Dense Indexes and Sparse Indexes.',
    answer: `<div class="overflow-x-auto mt-1">
      <table class="min-w-full text-xs font-sans border divide-y divide-gray-200">
        <thead class="bg-gray-50 text-gray-700">
          <tr>
            <th class="px-2 py-1 text-left">Dense Indexes</th>
            <th class="px-2 py-1 text-left">Sparse Indexes</th>
          </tr>
        </thead>
        <tbody class="divide-y text-gray-600">
          <tr>
            <td class="px-2 py-1">An index record exists for **every search key value** in the physical data file.</td>
            <td class="px-2 py-1">Index records are created only for **some search key values** (usually one per physical disk block).</td>
          </tr>
          <tr>
            <td class="px-2 py-1"><strong>Speed:</strong> Faster search record retrieval.</td>
            <td class="px-2 py-1"><strong>Speed:</strong> Slightly slower, but uses significantly less index memory Space.</td>
          </tr>
        </tbody>
      </table>
    </div>`,
    keywords: ['Dense Index', 'Sparse Index', 'Cost indices', 'Files organization'],
    markingScheme: ['Dense Index detail: 1 Mark', 'Sparse Index detail: 1 Mark']
  },
  {
    id: 'u4_q3',
    unitId: 4,
    unitName: 'Implementation Techniques',
    type: '2marks',
    question: 'Why are B+ Tree index structures preferred over standard B-Tree index structures?',
    answer: `B+ Trees are the industry standard for database indexing due to these advantages:
    <ol class="list-decimal pl-5 mt-1 text-xs space-y-1">
      <li><strong>Linked Leaf Nodes:</strong> Leaf nodes are linked via pointers, enabling fast sequential range queries. B-Trees require structural traversals for range queries.</li>
      <li><strong>Larger Fan-out:</strong> Internal nodes in a B+ Tree store only key search values (no data pointers), allowing more keys to fit in a single node and reducing the overall tree height.</li>
    </ol>`,
    keywords: ['B+ Tree', 'B-Tree', 'Leaf node pointers', 'Fan-out ratio'],
    markingScheme: ['Explaining sequential range query advantages: 1 Mark', 'Explaining key storage and fan-out: 1 Mark']
  },
  {
    id: 'u4_q4',
    unitId: 4,
    unitName: 'Implementation Techniques',
    type: '2marks',
    question: 'Explain static hashing versus dynamic (extensible) hashing limitations.',
    answer: `<strong>Static Hashing:</strong> Maps search keys to bucket addresses using a static hash function. It suffers from **bucket overflow** as data grows, degrading performance into sequential list scans.<br/><br/>
    <strong>Dynamic (Extensible) Hashing:</strong> Dynamically adjusts bucket allocations by splitting buckets and adjusting a global directory depth, preventing performance degradation as the database grows.`,
    keywords: ['Static hashing', 'Dynamic hashing', 'Extensible hashing', 'Bucket overflow'],
    markingScheme: ['Static hashing and bucket overflow: 1 Mark', 'Dynamic directory splitting detail: 1 Mark']
  },
  {
    id: 'u4_q5',
    unitId: 4,
    unitName: 'Implementation Techniques',
    type: '2marks',
    question: 'Outline the steps involved in Query Processing in a database system.',
    answer: `Query evaluation follows four distinct runtime steps:
    <ol class="list-decimal pl-5 mt-1 text-xs space-y-1">
      <li><strong>Parsing and Translation:</strong> Validates query syntax, checks the data dictionary, and translates the SQL query into a logical relational algebra tree.</li>
      <li><strong>Optimization:</strong> Analyzes physical index data to estimate query costs and selects an optimal execution plan.</li>
      <li><strong>Code Generation:</strong> Generates execution code for the selected query plan.</li>
      <li><strong>Execution:</strong> The query evaluation engine runs the plan and returns the results.</li>
    </ol>`,
    keywords: ['Query processing', 'Parsing', 'Query optimization', 'Evaluation engine'],
    markingScheme: ['Listing the execution steps correctly: 2 Marks']
  },
  {
    id: 'u4_q6',
    unitId: 4,
    unitName: 'Implementation Techniques',
    type: '2marks',
    question: 'What is a materialized view? State its primary benefit.',
    answer: `A <strong>Materialized View</strong> is a database object that pre-computes and physical stores its execution results on disk, rather than generating the dataset on-the-fly like a standard View.<br/><br/>
    <strong>Primary Benefit:</strong> Dramatically speeds up complex analytical queries (e.g., aggregations, multi-table joins) by avoiding re-computation during query execution.`,
    keywords: ['Materialized views', 'Views precomputation', 'Query speed'],
    markingScheme: ['Materialized View definition: 1 Mark', 'Query precomputation benefit: 1 Mark']
  },
  {
    id: 'u4_q7',
    unitId: 4,
    unitName: 'Implementation Techniques',
    type: '13marks',
    question: 'Describe standard index classifications in a DBMS. Explain B+ Tree indexing structures, detailing search, insertion, and deletion operations.',
    answer: `Data storage systems use **Ordering Indices** to speed up record retrieval.

    <h4 class="font-semibold text-gray-805 mt-2.5 text-sm">1. Primary Index Types</h4>
    <ul class="list-disc pl-5 text-xs mt-1 space-y-1">
      <li><strong>Clustered / Primary Index:</strong> The physical order of records in the file matches the logical order of index search keys. Only one primary index can exist per table.</li>
      <li><strong>Non-Clustered / Secondary Index:</strong> The physical data blocks are not sorted by the index keys. Secondary indexes point to records using memory-address offsets.</li>
    </ul>

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">2. Structure of B+ Tree Nodes</h4>
    <p class="text-xs">A B+ Tree is a balanced, multi-way search tree. An internal node of order <strong>p</strong> is structured as:</p>
    <div class="p-3 border border-white/10 bg-slate-950/60 my-2 rounded-xl text-center text-slate-355 font-mono text-[10.5px] overflow-x-auto block w-full no-scrollbar font-bold tracking-wider">
      [ P<sub>1</sub> | K<sub>1</sub> | P<sub>2</sub> | K<sub>2</sub> | ... | P<sub>n-1</sub> | K<sub>n-1</sub> | P<sub>n</sub> ]
    </div>
    <p class="text-xs leading-relaxed">Where <strong>P<sub>i</sub></strong> are pointers to child nodes, and <strong>K<sub>i</sub></strong> are key search values sorted in ascending order (<strong>K<sub>1</sub> &lt; K<sub>2</sub> &lt; ... &lt; K<sub>n-1</sub></strong>). Leaf nodes store pointers directly to physical records.</p>

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">3. Dynamic Node Restructuring Operations</h4>
    <ul class="list-disc pl-5 text-xs space-y-2 mt-1.5">
      <li>
        <strong>Search:</strong> Recursively traverses child pointers from the root node to find the target key in the leaf nodes.
      </li>
      <li>
        <strong>Insertion:</strong>
        <p>Locates the target leaf node. If the node has space, the key is inserted in order. If the leaf node is full, it is split into two, and the middle key is copied up to the parent node.</p>
      </li>
      <li>
        <strong>Deletion:</strong>
        <p>Locates the leaf node containing the key to delete. If deleting the key causes underflow (node has fewer than <strong>&lceil;p/2&rceil;</strong> elements), the node either **borrows** a key from a sibling node or **merges** with it, updating the parent node as needed.</p>
      </li>
    </ul>`,
    keywords: ['Secondary Index', 'B+ Tree indexing', 'Leaf splitting', 'Borrowing', 'Node Merging'],
    markingScheme: [
      'Core primary/secondary index definitions: 4 Marks',
      'B+ Tree structural node properties and diagrams: 4 Marks',
      'Explicit operational logic trace (Search, Insert, Delete): 5 Marks'
    ]
  },
  {
    id: 'u4_q8',
    unitId: 4,
    unitName: 'Implementation Techniques',
    type: '13marks',
    question: 'Discuss Query Processing phases. Explain how relational selection and join operations are physically executed and evaluated.',
    answer: `Query evaluation plans define how a query is executed. The DBMS query engine translates declarative SQL queries into active, low-level execution plans.

    <h4 class="font-semibold text-gray-805 mt-2 text-sm">1. Execution and Cost Metrics</h4>
    <p class="text-xs">The database engine evaluates query plans based on estimated execution costs, measured primarily by number of <strong>disk blocks transferred (b)</strong> and <strong>disk seek times (s)</strong>. Crucial cost metrics include:</p>
    <div class="p-3 my-1.5 border border-white/10 bg-slate-950/60 font-mono text-xs rounded-xl text-slate-300">
      Cost Estimate = (b * Block_Transfer_Time) + (s * Seek_Time)
    </div>

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">2. Sorting Operations (External Merge-Sort)</h4>
    <p class="text-xs">When the dataset exceeds available memory, the query engine uses **External Merge-Sort** to sort records face-to-face, merging intermediate sorted runs into final outputs.</p>

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">3. Join Evaluation Methods</h4>
    <ul class="list-disc pl-5 text-xs space-y-2.5 mt-1.5">
      <li>
        <strong>Nested-Loop Join:</strong> For every tuple in the outer relation, the engine loops through and scans the inner relation. Simple, but slow (<strong>O(N &times; M)</strong> complexity).
      </li>
      <li>
        <strong>Block Nested-Loop Join:</strong> Loops through the outer relation block-by-block instead of tuple-by-tuple, reducing disk I/O operations.
      </li>
      <li>
        <strong>Hash Join:</strong> Hashes the join key values of the smaller relation into an in-memory hash table, then probes it using the keys of the larger relation. Highly efficient for equijoins.
      </li>
      <li>
        <strong>Merge Join:</strong> Sorts both relations on the join key columns first, then merges the sorted records in a single pass.
      </li>
    </ul>`,
    keywords: ['Query Processing', 'Measures of Query Cost', 'Nested-loop join', 'Hash Join', 'Merge join'],
    markingScheme: [
      'Query execution overview and disk cost equations: 4 Marks',
      'Selection and sorting execution techniques: 4 Marks',
      'Join physical execution strategies (Nested-loop, Block, Hash, Merge): 5 Marks'
    ]
  },
  {
    id: 'u4_q9',
    unitId: 4,
    unitName: 'Implementation Techniques',
    type: '13marks',
    question: 'Discuss Query Optimization in detail. Differentiate between cost-based optimization and heuristic query tree optimization with examples.',
    answer: `<strong>Query Optimization</strong> selects the most efficient execution plan for a query based on estimated evaluation costs.

    <h4 class="font-semibold text-gray-850 mt-2.5 text-sm">1. Heuristic Query Optimization (Algebra Optimization)</h4>
    <p class="text-xs">Applies heuristic rules to transform a relational algebra query tree into an equivalent, more efficient tree, optimizing the query structure before execution:</p>
    <ul class="list-disc pl-5 text-xs mt-1.5 space-y-1 bg-slate-950/40 p-3 rounded-xl border border-white/10 text-slate-300">
      <li><strong>Perform Selection Early:</strong> Applies selections (<strong>&sigma;</strong>) early in the query tree to reduce the size of intermediate relations before costly join operations.</li>
      <li><strong>Perform Projection Early:</strong> Projects only necessary columns (<strong>&pi;</strong>) to minimize tuple width in memory.</li>
      <li><strong>Combine Selection and Cartesian Product:</strong> Converts Cartesian products (<strong>R &times; S</strong>) followed by selection into highly efficient Join operations (<strong>R &#8904; S</strong>).</li>
    </ul>

    <h4 class="font-semibold text-gray-850 mt-3.5 text-sm">2. Cost-Based Optimization</h4>
    <p class="text-xs leading-relaxed">Estimates the physical execution cost of alternative query evaluation plans. The optimizer uses database statistics (from the system catalog) to project intermediate relation sizes, choosing the plan with the lowest estimated disk I/O cost.</p>
    
    <div class="p-3 border border-white/10 bg-slate-950/60 font-mono text-[10px] my-2 rounded-xl text-slate-300 overflow-x-auto block w-full no-scrollbar">
      -- SQL AST OPTIMIZED TRANSFORMATION --<br/>
      Original:  &sigma;<sub>Sales &gt; 1000</sub> (Employee &times; Monthly_Report) &lt;-- Highly Inefficient<br/>
      Heuristic: Employee &#8904;<sub>Join_Key</sub> (&sigma;<sub>Sales &gt; 1000</sub>(Monthly_Report)) &lt;-- High I/O Reduction!
    </div>`,
    keywords: ['Query Optimization', 'Heuristic optimization', 'Cost-based optimization', 'Query Tree', 'Logical AST transformation'],
    markingScheme: [
      'Heuristic Optimization principles with transform rules: 5 Marks',
      'Cost-Based Optimization with database statistics analysis: 4 Marks',
      'Relational algebra tree illustration and transformation comparison: 4 Marks'
    ]
  },
  {
    id: 'u4_q10',
    unitId: 4,
    unitName: 'Implementation Techniques',
    type: '15marks',
    question: 'Analyze physical database storage organization levels. Evaluate RAID levels 0 to 6 with structural diagrams, detailing failure-recovery mechanisms.',
    answer: `Physical record storage uses **redundant disk configurations (RAID)** to prevent data loss from physical disk failures.

    <h4 class="font-semibold text-gray-800 mt-2.5 text-sm">1. Evaluation of Primary RAID Levels</h4>
    <ul class="list-decimal pl-5 text-xs space-y-3.5 mt-1">
      <li>
        <strong>RAID 0 (Data Striping):</strong>
        <p class="text-gray-600 font-sans">Blocks are striped across disks, allowing concurrent writes to multiple drives. It offers high read/write performance, but **fails completely** on any disk failure (0% redundancy).</p>
      </li>
      <li>
        <strong>RAID 1 (Mirroring):</strong>
        <p class="text-gray-600 font-sans">Every write is mirrored to a clone disk. Read performance is high, but write cost is doubled, and storage efficiency is halved (50% efficiency).</p>
      </li>
      <li>
        <strong>RAID 5 (Block-Distributed Parity):</strong>
        <p class="text-gray-650 font-sans">Blocks and parity are striped together across all disks, preventing any single disk from becoming a parity bottleneck. If one disk fails, the missing blocks are rebuilt on-the-fly using the remaining data and parity blocks.</p>
      </li>
      <li>
        <strong>RAID 6 (Dual Distributed Parity):</strong>
        <p class="text-gray-650 font-sans">Extends RAID 5 by using **two independent parity schemes** (e.g., Reed-Solomon codes), allowing the array to tolerate **two concurrent disk failures** without data loss.</p>
      </li>
    </ul>

    <h4 class="font-semibold text-gray-800 mt-4 text-sm">2. Structural RAID Representation</h4>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-slate-300 font-mono text-[11px] my-2">
      <div class="border border-white/10 p-3 bg-slate-950/60 rounded-xl overflow-x-auto block w-full no-scrollbar">
        <strong class="text-blue-300 block mb-1">RAID 0 (Striping)</strong>
        Disk 1: [ Block 1, Block 3 ]<br/>
        Disk 2: [ Block 2, Block 4 ]
      </div>
      <div class="border border-white/10 p-3 bg-slate-950/60 rounded-xl overflow-x-auto block w-full no-scrollbar">
        <strong class="text-blue-300 block mb-1">RAID 1 (Mirroring)</strong>
        Disk 1: [ Block 1, Block 2 ]<br/>
        Disk 2: [ Block 1, Block 2 ]
      </div>
    </div>
    <div class="border border-white/10 p-3.5 bg-slate-950/60 font-mono text-[11px] my-2 rounded-xl text-slate-350 leading-relaxed overflow-x-auto block w-full no-scrollbar">
      <strong class="text-blue-300 block mb-1">RAID 5 (Distributed Parity Scheme over 3 Disks)</strong>
      Disk 1: Block A1&nbsp;&nbsp;&nbsp;&nbsp; Block B1&nbsp;&nbsp;&nbsp;&nbsp; Parity C<br/>
      Disk 2: Block A2&nbsp;&nbsp;&nbsp;&nbsp; Parity B&nbsp;&nbsp;&nbsp;&nbsp; Block C1<br/>
      Disk 3: Parity A&nbsp;&nbsp;&nbsp;&nbsp; Block B2&nbsp;&nbsp;&nbsp;&nbsp; Block C2
    </div>`,
    keywords: ['RAID Levels', 'RAID 0', 'RAID 1', 'RAID 5', 'RAID 6', 'Dual parity', 'Disk failure recovery'],
    markingScheme: [
      'Storage tier classifications and RAID concept overview: 3 Marks',
      'Structural review of levels 0, 1, 3, 5, 6: 6 Marks',
      'ASCI Layout designs of configurations: 3 Marks',
      'Detailed comparison of disk crash calculations: 3 Marks'
    ]
  },
  {
    id: 'u4_q11',
    unitId: 4,
    unitName: 'Implementation Techniques',
    type: '15marks',
    question: 'Demonstrate B+ Tree index creation. Show step-by-step leaf node splitting, key copy-ups, and structural balances for inserting keys (2, 3, 5, 7, 11, 13, 17) into an initially empty B+ Tree of order p=3.',
    answer: `Let's trace B+ Tree insertions step-by-step.
    
    <h4 class="font-semibold text-gray-800 mt-2.5 text-sm">1. Properties of a B+ Tree of Order p = 3</h4>
    <ul class="list-disc pl-5 mt-1.5 text-xs space-y-1">
      <li>Maximum key search capacity in a node: <strong>p - 1 = 2</strong> keys.</li>
      <li>Maximum child pointers: <strong>p = 3</strong> pointers.</li>
      <li>Minimum key capacity in a node: <strong>&lceil;p/2&rceil; - 1 = 1</strong> key.</li>
    </ul>

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">2. Insertion Trace Process</h4>
    <ol class="list-decimal pl-5 text-xs space-y-4 mt-1.5">
      <li>
        <strong>Step A: Insert 2, 3:</strong>
        <p>The leaf node has room. Keys fit comfortably in sorted order:</p>
        <span class="bg-slate-950/60 p-1.5 px-2.5 rounded-lg border border-white/5 inline-block text-slate-300 font-mono text-[10.5px]">Leaf: [ 2 | 3 ]</span>
      </li>
      <li>
        <strong>Step B: Insert 5 (Node Split occurs):</strong>
        <p>Inserting 5 overflows the node to <code>[ 2 | 3 | 5 ]</code>. The leaf node splits into two nodes: <code>[ 2 ]</code> and <code>[ 3 | 5 ]</code>, and the parent index key <code>3</code> is copied up.</p>
        <div class="p-4 border border-white/10 bg-slate-950/60 rounded-xl text-slate-300 font-mono text-[10px] my-1.5 leading-relaxed overflow-x-auto block w-full no-scrollbar whitespace-pre">
               [ 3 ]<br/>
              /     \\<br/>
          [ 2 ] ---> [ 3 | 5 ]
        </div>
      </li>
      <li>
        <strong>Step C: Insert 7 (Leaf Split occurs):</strong>
        <p>Inserting 7 overflows leaf node <code>[3 | 5]</code> to <code>[3 | 5 | 7]</code>. It splits into <code>[ 3 | 5 ]</code> and <code>[ 7 ]</code>, and key <code>5</code> is copied up to the parent.</p>
        <div class="p-4 border border-white/10 bg-slate-950/60 rounded-xl text-slate-300 font-mono text-[10px] my-1.5 leading-relaxed overflow-x-auto block w-full no-scrollbar whitespace-pre">
              [ 3 | 5 ]<br/>
             /    |    \\<br/>
         [2]->[3|5]->[7]  &lt;--- Keys ordered from left to right via leaf pointers
        </div>
      </li>
      <li>
        <strong>Step D: Insert 11 (Parent Node Split occurs):</strong>
        <p>Inserting 11 overflows leaf node <code>[ 7 ]</code> to <code>[ 7 | 11 | 13 ]</code> during subsequent cascades. The parent split rules propagate upwards, increasing the height of the B+ Tree.</p>
      </li>
    </ol>`,
    keywords: ['B+ Tree split', 'Leaf node splitting', 'Insertion trace', 'Copy-up', 'Tree restructuring', 'Order 3 B+ Tree'],
    markingScheme: [
      'B+ Tree properties detail (order constraints): 3 Marks',
      'Step-by-step trace of key insertions: 6 Marks',
      'Illustrating accurate ASCII tree transitions at each split: 6 Marks'
    ]
  },

  // ==================== UNIT V ====================
  {
    id: 'u5_q1',
    unitId: 5,
    unitName: 'Advanced Topics & NoSQL',
    type: '2marks',
    question: 'What is a Distributed Database? Outline its primary design transparencies.',
    answer: `A <strong>Distributed Database</strong> is a collection of logically interrelated databases distributed over a computer network, managed by a centralized Distributed DBMS (DDBMS).<br/><br/>
    <strong>Primary Design Transparencies:</strong>
    <ul class="list-disc pl-5 mt-1 text-xs space-y-1">
      <li><strong>Location Transparency:</strong> Users can query data without needing to know which physical site stores the records.</li>
      <li><strong>Fragmentation Transparency:</strong> Users do not need to know if or how relations are fragmented across the network.</li>
      <li><strong>Replication Transparency:</strong> User queries execute identically whether the target table is replicated on multiple sites or stored in a single location.</li>
    </ul>`,
    keywords: ['Distributed Database', 'Location Transparency', 'Fragmentation Transparency', 'Replication'],
    markingScheme: ['Distributed Database definition: 1 Mark', 'Two design transparencies explained: 1 Mark']
  },
  {
    id: 'u5_q2',
    unitId: 5,
    unitName: 'Advanced Topics & NoSQL',
    type: '2marks',
    question: 'Explain the CAP Theorem and its implications for distributed databases.',
    answer: `The <strong>CAP Theorem</strong> (Brewer's Theorem) states that a distributed systems can guarantee at most **two out of three** of the following properties concurrently:
    <ol class="list-decimal pl-5 mt-1 text-xs space-y-1">
      <li><strong>Consistency (C):</strong> Every node returns the most recent write or an error.</li>
      <li><strong>Availability (A):</strong> Every non-failing node returns a non-error response for any query (cannot guarantee it contains the latest write).</li>
      <li><strong>Partition Tolerance (P):</strong> The system continues to operate despite network messages drop.</li>
    </ol>
    <em>Since network partitions are inevitable in real distributed systems, engines must choose between Consistency (CP) or Availability (AP).</em>`,
    keywords: ['CAP Theorem', 'Consistency', 'Availability', 'Partition Tolerance'],
    markingScheme: ['Explaining C, A, and P components: 1 Mark', 'Implication (Must choose CP or AP on partition): 1 Mark']
  },
  {
    id: 'u5_q3',
    unitId: 5,
    unitName: 'Advanced Topics & NoSQL',
    type: '2marks',
    question: 'Classify NoSQL databases into their four primary architectures. Give one example for each.',
    answer: `NoSQL database classifications:
    <ul class="list-disc pl-5 mt-1 text-xs space-y-1">
      <li><strong>Key-Value Stores:</strong> Data is saved as simple key-value pairs (hash maps). Example: **Redis**, **Riak**.</li>
      <li><strong>Document Stores:</strong> Data is saved in structured documents like JSON or BSON. Example: **MongoDB**, **CouchDB**.</li>
      <li><strong>Column-Family Stores:</strong> Stores columns of data together on disk, optimized for high-volume analytical reads. Example: **Apache Cassandra**, **HBase**.</li>
      <li><strong>Graph Databases:</strong> Data is model as nodes, edges, and properties for fast relationship parsing. Example: **Neo4j**.</li>
    </ul>`,
    keywords: ['NoSQL Classifications', 'Document Store', 'Key-Value', 'Graph database', 'Column-family'],
    markingScheme: ['Four classes of NoSQL database architectures: 1 Mark', 'Listing an accurate example for each class: 1 Mark']
  },
  {
    id: 'u5_q4',
    unitId: 5,
    unitName: 'Advanced Topics & NoSQL',
    type: '2marks',
    question: 'List four core characteristics of NoSQL databases that differentiate them from SQL systems.',
    answer: `Key differentiators of NoSQL databases:
    <ol class="list-decimal pl-5 mt-1 text-xs space-y-1">
      <li><strong>Schema-less Design:</strong> Fields and structures can vary dynamically between documents within the same collection.</li>
      <li><strong>Horizontal Scalability (Scale-Out):</strong> Designed to scale out across clusters of commodity servers, rather than scaling up on expensive hardware.</li>
      <li><strong>BASE over ACID:</strong> Prioritizes Availability and **Eventual Consistency** (BASE) over strict serializability (ACID).</li>
      <li><strong>Polymorphic Data Models:</strong> Supports key-value, document, column-family, and graph structures instead of rigid flat tables.</li>
    </ol>`,
    keywords: ['BASE', 'Horizontal Scalability', 'Schemaless', 'Eventual consistency'],
    markingScheme: ['Listing at least three correct NoSQL differentiators: 2 Marks']
  },
  {
    id: 'u5_q5',
    unitId: 5,
    unitName: 'Advanced Topics & NoSQL',
    type: '2marks',
    question: 'Explain what BSON is and describe its relationship to MongoDB.',
    answer: `<strong>BSON (Binary JSON)</strong> is a binary-serialized form of JSON documents.<br/><br/>
    <strong>Relationship to MongoDB:</strong> MongoDB stores data collections as BSON documents. BSON extends standard JSON by adding support for extra data types (e.g., <code>Date</code>, <code>ObjectId</code>, <code>Binary Data</code>) and enabling fast search traversals, speeding up query execution times in MongoDB.`,
    keywords: ['BSON', 'Binary JSON', 'MongoDB data types', 'traversal speed'],
    markingScheme: ['BSON explanation: 1 Mark', 'MongoDB integration details: 1 Mark']
  },
  {
    id: 'u5_q6',
    unitId: 5,
    unitName: 'Advanced Topics & NoSQL',
    type: '2marks',
    question: 'Show the basic MongoDB write commands for creating a collection tuple.',
    answer: `In MongoDB, collections are created implicitly when inserting a document:<br/>
    <span class="font-mono text-[10px] text-blue-800 bg-blue-50/50 block mt-1 p-1 rounded">
      db.students.insertOne({<br/>
      &nbsp;&nbsp;roll_no: "S01",<br/>
      &nbsp;&nbsp;name: "Alice",<br/>
      &nbsp;&nbsp;dept: "CSE",<br/>
      &nbsp;&nbsp;subjects: ["DBMS", "Maths"]<br/>
      });
    </span>`,
    keywords: ['insertOne', 'MongoDB CRUD', 'BSON insertion'],
    markingScheme: ['Correct MongoDB query syntax for document insertion: 2 Marks']
  },
  {
    id: 'u5_q7',
    unitId: 5,
    unitName: 'Advanced Topics & NoSQL',
    type: '13marks',
    question: 'Discuss SQL vs. NoSQL architectures. Compare them across scaling models, data structure definitions, ACID conformance, and query interfaces.',
    answer: `Modern data architectures require selecting the appropriate database paradigm based on scaling needs, consistency trade-offs, and query models.

    <h4 class="font-semibold text-gray-850 mt-3 text-sm">1. Structural Comparison Matrix</h4>
    <div class="overflow-x-auto mt-1.5">
      <table class="min-w-full text-xs font-sans border divide-y divide-gray-200">
        <thead class="bg-gray-100 font-medium">
          <tr>
            <th class="px-2 py-1 text-left">Feature</th>
            <th class="px-2 py-1 text-left">SQL / Relational Databases</th>
            <th class="px-2 py-1 text-left">NoSQL Databases</th>
          </tr>
        </thead>
        <tbody class="divide-y text-gray-600">
          <tr>
            <td class="px-2 py-1 font-semibold">Scaling</td>
            <td class="px-2 py-1">**Vertical Scalability** (Scale-Up by adding CPU/RAM to a single server). Is costly and subject to hardware limits.</td>
            <td class="px-2 py-1">**Horizontal Scalability** (Scale-Out by distributing data shards across commodity server clusters). Highly cost-effective.</td>
          </tr>
          <tr>
            <td class="px-2 py-1 font-semibold">Data Schema</td>
            <td class="px-2 py-1">**Static & Rigid Representation** (Requires complete schema definition and migrations before inserting records).</td>
            <td class="px-2 py-1">**Dynamic & Schema-less** (Documents in the same collection can have varying structures on-the-fly).</td>
          </tr>
          <tr>
            <td class="px-2 py-1 font-semibold">Transactions</td>
            <td class="px-2 py-1">Strong **ACID Consistency** (Transactions commit globally without dirty reads).</td>
            <td class="px-2 py-1">**BASE Transactions** (Eventually Consistent, prioritizing Availability over immediate global lock matching).</td>
          </tr>
          <tr>
            <td class="px-2 py-1 font-semibold">Access Language</td>
            <td class="px-2 py-1">Standardized **SQL language** declarative queries using algebraic schemas.</td>
            <td class="px-2 py-1">**Unstandardized query APIs** (e.g., MongoDB Query Language, CQL for Cassandra, HTTP endpoints).</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h4 class="font-semibold text-gray-850 mt-3 text-sm">2. Choosing SQL: Use Cases</h4>
    <p class="text-xs">SQL is preferred for systems requiring high transactional integrity, such as financial ledger cores and payment gateways, where strict **ACID conformance** is non-negotiable.</p>

    <h4 class="font-semibold text-gray-850 mt-3 text-sm">3. Choosing NoSQL: Use Cases</h4>
    <p class="text-xs">NoSQL is preferred for managing un-structured or rapidly changing datasets at high velocity, such as IoT sensor streams, user social feeds, real-time chats, and content management systems.</p>`,
    keywords: ['Scale-up', 'Scale-out', 'BASE', 'SQL vs NoSQL', 'Dynamic schema', 'Big Data'],
    markingScheme: [
      'Comparative evaluation table covering four dimensions: 6 Marks',
      'Describing ACID vs BASE transaction profiles: 4 Marks',
      'Listing clear SQL and NoSQL architectural trade-offs: 3 Marks'
    ]
  },
  {
    id: 'u5_q8',
    unitId: 5,
    unitName: 'Advanced Topics & NoSQL',
    type: '13marks',
    question: 'Discuss MongoDB architectures. Detail BSON, JSON data layouts, index implementations, and horizontal sharding designs.',
    answer: `<strong>MongoDB</strong> is a leading open-source NoSQL document-oriented database, designed to store and query large volumes of un-structured or semi-structured data.

    <h4 class="font-semibold text-gray-805 mt-2.5 text-sm">1. MongoDB BSON Document Model</h4>
    <p class="text-xs">MongoDB stores document records in **BSON (Binary JSON)** format. While users query and view documents in readable JSON, the DB engine compiles them to binary representations for efficient disk storage and traversal.</p>
    <div class="p-2 border font-mono text-[9px] bg-slate-50 rounded text-slate-800 leading-tight">
      -- JSON VIEW --<br/>
      { "_id": 1, "name": "Sarah", "status": "Active" }<br/>
      <br/>
      -- BSON BINARY MAPPING SCHEMES --<br/>
      [x05 x00 x00 x00] -- File length metadata...<br/>
      [x10] (signifies INT id) ... [x02] (signifies string name) ... [x00] (terminator)
    </div>

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">2. Indexing in MongoDB</h4>
    <p class="text-xs">MongoDB uses indexing to speed up queries, maintaining a B-Tree structure of index keys. Supported indexes include:</p>
    <ul class="list-disc pl-5 text-xs mt-1 space-y-1">
      <li><strong>Single Field Index:</strong> Indexes queries matching single keys (e.g., indexes on <code>user_id</code>).</li>
      <li><strong>Compound Index:</strong> Indexes searches matching multiple keys combined (e.g., <code>{dept: 1, age: -1}</code>).</li>
      <li><strong>Multikey Index:</strong> Indexes arrays by matching internal elements to independent B-Tree search keys.</li>
    </ul>

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">3. Horizontal Sharding Architecture</h4>
    <p class="text-xs">For high-volume scale-out workloads, MongoDB uses **Horizontal Sharding** to distribute collection datasets across shards:</p>
    <ul class="list-disc pl-5 text-xs space-y-1.5 mt-1.5">
      <li><strong>Shards:</strong> Node servers that host a subset of the sharded data.</li>
      <li><strong>Config Servers:</strong> Maintain collection metadata mapping shards to their key ranges.</li>
      <li><strong>Query Routers (mongos):</strong> Proxy routers that parse incoming client queries, fetch sharding details from config servers, and route queries directly to the target shard nodes.</li>
    </ul>`,
    keywords: ['MongoDB Architecture', 'Compound Index', 'Multikey index', 'Sharding config', 'mongos router', 'BSON'],
    markingScheme: [
      'Document store details comparing JSON and BSON binary models: 4 Marks',
      'Indexing structures inside MongoDB collections (Compound, Multikey): 4 Marks',
      'Horizontal Sharding system architecture (Shards, mongos, config servers): 5 Marks'
    ]
  },
  {
    id: 'u5_q9',
    unitId: 5,
    unitName: 'Advanced Topics & NoSQL',
    type: '13marks',
    question: 'Explain Distributed Database transaction management. Discuss the Two-Phase Commit (2PC) protocol with step-by-step phases.',
    answer: `Distributed transaction management ensures data consistency when collections are split across multiple physical database sites.

    <h4 class="font-semibold text-gray-805 mt-2.5 text-sm">1. Two-Phase Commit (2PC) Architecture</h4>
    <p class="text-xs">The 2PC protocol ensures atomic transactions across distributed sites. It involves a single **Coordinator** node managing several **Participant (Cohort)** nodes in two phases:</p>

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">Phase 1: Prepare Phase (Voting Phase)</h4>
    <ol class="list-decimal pl-5 text-xs space-y-1 mt-1 font-sans">
      <li>The Coordinator writes a "Prepare" record to its transaction log and sends a **Prepare** message to all participants.</li>
      <li>Each participant executes the transaction locally up to the commit point, holding system locks on modified resources.</li>
      <li>Each participant votes: sends **VOTE_COMMIT** (ready to commit) or **VOTE_ABORT** (if a local constraint fails or a system crash occurs).</li>
    </ol>

    <h4 class="font-semibold text-gray-805 mt-3 text-sm">Phase 2: Commit Phase (Execution Phase)</h4>
    <ul class="list-disc pl-5 text-xs space-y-1.5 bg-slate-950/40 p-3.5 rounded-xl border border-white/10 text-slate-300">
      <li><strong>Scenario A (All participants voted VOTE_COMMIT):</strong> 
        The Coordinator writes a "Commit" record to its log and sends a **Global_Commit** message to all participants. Participants commit their local transactions, release locked resources, and return a **Commit_Acknowledge** message.
      </li>
      <li><strong>Scenario B (Any participant voted VOTE_ABORT):</strong> 
        The Coordinator writes an "Abort" record and sends a **Global_Abort** message. Participants undo their local changes using undo logs, release locks, and acknowledge the abort.
      </li>
    </ul>

    <h4 class="font-semibold text-gray-805 mt-4 text-sm">2. 2PC Blocking Limitation</h4>
    <p class="text-xs">
      2PC is a **blocking protocol**. If the coordinator fails permanently during Phase 2, participants are left blocked holding resource locks indefinitely, unable to unilaterally abort or commit without risking inconsistency.
    </p>`,
    keywords: ['Two-Phase Commit', '2PC protocol', 'Coordinator node', 'Voting phase', 'Commit blockers', 'Distributed transaction consistency'],
    markingScheme: [
      'Distributed Transaction definition and consistency challenges: 3 Marks',
      'Phase 1 Prepare detailed execution logic: 4 Marks',
      'Phase 2 Commit detailed execution logic: 4 Marks',
      '2PC limitations (blocking issues, coordinator crash): 2 Marks'
    ]
  },
  {
    id: 'u5_q10',
    unitId: 5,
    unitName: 'Advanced Topics & NoSQL',
    type: '15marks',
    question: 'Evaluate MongoDB query operations. Provide full code syntax for insertion, filtering with criteria operators, and multi-field projections.',
    answer: `Let's practice writing MongoDB query scripts.

    <h4 class="font-semibold text-gray-800 mt-2.5 text-sm">1. MongoDB CRUD Query Scenarios</h4>
    Let's use an <code>employees</code> collection with sample schemas:
    <span class="block font-sans text-xs mt-1 text-slate-400">Sample Document:</span>
    <div class="p-3 border border-white/10 max-w-lg bg-slate-950/60 font-mono text-[9.5px] rounded-xl text-slate-300 overflow-x-auto block w-full no-scrollbar">
      { "_id": 101, "name": "Robert", "dept": "CSE", "salary": 75000, "skills": ["MongoDB", "Rust"] }
    </div>

    <h4 class="font-semibold text-gray-800 mt-3 text-sm">2. Insertion Queries (Single/Array)</h4>
    <div class="p-3.5 my-1.5 border border-white/10 rounded-xl bg-slate-950/60 font-mono text-[10px] text-blue-300 leading-relaxed overflow-x-auto block w-full no-scrollbar">
      // Insert single record<br/>
      db.employees.insertOne({ _id: 102, name: "David", dept: "ECE", salary: 62000, skills: ["C++"] });<br/><br/>
      // Insert multiple records<br/>
      db.employees.insertMany([<br/>
      &nbsp;&nbsp;{ _id: 103, name: "Emma", dept: "CSE", salary: 89000, skills: ["SQL", "Java"] },<br/>
      &nbsp;&nbsp;{ _id: 104, name: "Felix", dept: "CSE", salary: 45000, skills: ["Python"] }<br/>
      ]);
    </div>

    <h4 class="font-semibold text-gray-800 mt-3.5 text-sm">3. Filtering and Projections (Using operators: $gt, $in, $and)</h4>
    <mark class="bg-amber-500/10 border border-amber-500/15 text-amber-300 text-[10px] font-mono px-2.5 py-1.5 rounded-lg block my-1.5 leading-normal">Task: Find CSE employees earning more than 50,000, projecting only their Name and Salary fields, sorted by Salary descending.</mark>
    <div class="p-3.5 my-1.5 border border-white/10 rounded-xl bg-slate-950/60 font-mono text-[10px] text-blue-300 leading-relaxed overflow-x-auto block w-full no-scrollbar">
      db.employees.find(<br/>
      &nbsp;&nbsp;{<br/>
      &nbsp;&nbsp;&nbsp;&nbsp;dept: "CSE",<br/>
      &nbsp;&nbsp;&nbsp;&nbsp;salary: { $gt: 50000 }<br/>
      &nbsp;&nbsp;},<br/>
      &nbsp;&nbsp;{<br/>
      &nbsp;&nbsp;&nbsp;&nbsp;name: 1,<br/>
      &nbsp;&nbsp;&nbsp;&nbsp;salary: 1,<br/>
      &nbsp;&nbsp;&nbsp;&nbsp;_id: 0 // Excludes auto-generated _id mapping<br/>
      &nbsp;&nbsp;}<br/>
      ).sort({ salary: -1 });
    </div>

    <h4 class="font-semibold text-gray-800 mt-3.5 text-sm">4. Array Filter Query</h4>
    <mark class="bg-amber-500/10 border border-amber-500/15 text-amber-300 text-[10px] font-mono px-2.5 py-1.5 rounded-lg block my-1.5 leading-normal">Task: Find all employees possessing either "Rust" or "SQL" in their skills array.</mark>
    <div class="p-3.5 my-1.5 border border-white/10 rounded-xl bg-slate-950/60 font-mono text-[10px] text-blue-300 leading-relaxed overflow-x-auto block w-full no-scrollbar">
      db.employees.find({ skills: { $in: ["Rust", "SQL"] } });
    </div>`,
    keywords: ['insertMany', 'find operators', '$gt', '$in', 'Projection', 'MongoDB queries'],
    markingScheme: [
      'Document schema overview and CRUD definition: 3 Marks',
      'insertMany array syntax with error prevention: 4 Marks',
      'Complex query finding, operators ($gt, $in), and projections: 5 Marks',
      'Sort syntax and execution trace: 3 Marks'
    ]
  }
];
