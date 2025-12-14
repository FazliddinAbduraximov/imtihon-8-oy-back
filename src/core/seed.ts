import { DataSource } from 'typeorm';
import { faker } from '@faker-js/faker';
import { TeacherEntity } from './entity/teacher.entity';
import { GroupEntity } from './entity/group.entity';
import { StudentEntity } from './entity/student.entity';
import { Specification } from './entity/specification';
import { LessonEntity } from './entity/lesson.entity';
import { DocumentEntity } from './entity/document.entity';


const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'fazliddin',
  password: '1234',
  database: 'imtihon',
  entities: [
    TeacherEntity,
    GroupEntity,
    StudentEntity,
    Specification,
    LessonEntity,   // <-- SHU YERGA QO‘YISH SHART!
    DocumentEntity
  ],
  synchronize: false,
});


const SPECS = [
  { id: "6707078e-250b-4cd3-b33c-53c5b2aad85b", name: "React Native" },
  { id: "4bb444fe-4f10-4942-bca1-7a38e4ede9f8", name: "Flutter" },

  { id: "f9467c95-8e45-4dea-96b5-7b77dcacd629", name: "React" },
  { id: "c49b965a-3322-43e1-804f-bf611aa47136", name: "Vue" },
  { id: "2cfdaf90-c79e-407d-9413-2638d84c725c", name: "Angular" },

  { id: "d21f476a-415a-4f96-b040-33c3b9305aec", name: "Node.js" },
  { id: "95034c06-69cb-43d5-ae77-db8d58289db8", name: "Java" },
  { id: "876c08a5-498f-4682-9be2-ed0ebb13cd7d", name: "Python" },
  { id: "f71e1f93-4ce0-47c8-80bd-67f62fdce91c", name: "Go" },
  { id: "0c77560a-d23f-4382-95e1-099124d1b91d", name: "C++" },
  { id: "79a54945-0126-4a98-bd79-aa320138a606", name: "C#" },
  { id: "79a2733d-1286-4d0c-85a9-998a9ea356a8", name: "PHP" },
  { id: "6732de41-4f46-4d40-acfe-730afc7add3f", name: "Ruby" },

  { id: "89cb003f-4916-4d37-9e0e-f96420046f94", name: "Swift" },
  { id: "64258faa-414e-42fc-a96c-c9ae7deddb16", name: "Kotlin" },
  { id: "04aca7d0-4858-4ee7-b128-0a3a33f32830", name: "Objective-C" },

  { id: "6f645164-f81c-4056-a3bb-913e22c59a1d", name: "TypeScript" },
  { id: "42f19a30-9881-4c69-8a1a-b478bb81bd6e", name: "JavaScript" },
  { id: "80bb1027-2eea-41dd-adb9-726910996187", name: "HTML" },
  { id: "0f8a26a3-d0dc-4fd6-af41-83bc36c6b773", name: "CSS" },

  { id: "f90425e7-10ae-4b84-8739-aaa70a0d91f4", name: "SQL" }
];


async function seed() {
  await AppDataSource.initialize();

  const teacherRepo = AppDataSource.getRepository(TeacherEntity);
  const groupRepo = AppDataSource.getRepository(GroupEntity);
  const studentRepo = AppDataSource.getRepository(StudentEntity);
  const specRepo = AppDataSource.getRepository(Specification);

  console.log("⏳ Seeding specifications...");
  const specEntities = await specRepo.save(SPECS);


  console.log("⏳ Creating teachers...");
  const teachers: TeacherEntity[] = [];

  for (let i = 0; i < 100; i++) {
    const t = teacherRepo.create({
      name: faker.person.fullName(),
      username: faker.internet.username().toLowerCase() + i,
      password: faker.internet.password(),
      avatarUrl: '',
      specifications: faker.helpers.arrayElements(specEntities, faker.number.int({ min: 1, max: 5 }))
    });
    teachers.push(t);
  }

  await teacherRepo.save(teachers);

  console.log("⏳ Creating groups...");
  const groups: GroupEntity[] = [];

  for (let i = 0; i < 100; i++) {
    const teacher = faker.helpers.arrayElement(teachers);

    const g = groupRepo.create({
      name: `Group-${i + 1}`,
      startTime: "09:00",
      endTime: "11:00",
      durationInMonths: faker.number.int({ min: 6, max: 12 }),
      teacherId: teacher.id
    });

    groups.push(g);
  }

  await groupRepo.save(groups);

  console.log("⏳ Creating students...");
  const students: StudentEntity[] = [];

  for (const group of groups) {
    const count = faker.number.int({ min: 10, max: 15 });

    for (let i = 0; i < count; i++) {
      const s = studentRepo.create({
        name: faker.person.fullName(),
        email: faker.internet.email().toLowerCase() + faker.number.int(9999),
        password: faker.internet.password(),
        groupId: group.id,
        avatarUrl: '',
      });

      students.push(s);
    }
  }

  await studentRepo.save(students);

  console.log("✅ Seeding completed!");

  process.exit(0);
}

seed().catch((err) => console.error(err));
