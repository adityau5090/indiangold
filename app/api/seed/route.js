import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Product from '@/models/Product';

const DUMMY_PRODUCTS = [
    {
        name: 'Paracetamol 500mg',
        title: 'Effective Pain Reliever & Fever Reducer',
        description: 'Paracetamol is a widely used medicine that helps to relieve pain and reduce fever. It is commonly used for headaches, muscle aches, arthritis, backache, toothaches, colds, and fevers.',
        category: 'Pain Relief',
        images: [
            'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1626077363625-d72545d9472e?auto=format&fit=crop&q=80&w=600',
        ],
        price: 5.99
    },
    {
        name: 'Amoxicillin 250mg',
        title: 'Antibiotic for Bacterial Infections',
        description: 'Amoxicillin is a penicillin antibiotic that fights bacteria. It is used to treat many different types of infection caused by bacteria, such as tonsillitis, bronchitis, pneumonia, and infections of the ear, nose, throat, skin, or urinary tract.',
        category: 'Antibiotics',
        images: [
            'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=600',
        ],
        price: 12.50
    },
    {
        name: 'Cetirizine 10mg',
        title: '24-Hour Allergy Relief',
        description: 'Cetirizine is an antihistamine used to relieve allergy symptoms such as watery eyes, runny nose, itching eyes/nose, and sneezing. It is also used to treat itching and swelling caused by hives.',
        category: 'Allergy',
        images: [
            'https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&q=80&w=600',
        ],
        price: 8.99
    },
    {
        name: 'Ibuprofen 200mg',
        title: 'Anti-inflammatory Pain Relief',
        description: 'Ibuprofen is a nonsteroidal anti-inflammatory drug (NSAID). It works by reducing hormones that cause inflammation and pain in the body. It is used to reduce fever and treat pain or inflammation caused by many conditions such as headache, toothache, back pain, arthritis, menstrual cramps, or minor injury.',
        category: 'Pain Relief',
        images: [
            'https://images.unsplash.com/photo-1588775405975-6c81bf503b87?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1499540633125-484965b60031?auto=format&fit=crop&q=80&w=600',
        ],
        price: 6.49
    },
    {
        name: 'Vitamin C 1000mg',
        title: 'Daily Immune Support Supplement',
        description: 'Vitamin C is an essential nutrient that supports the immune system. It acts as an antioxidant, helping to protect cells from the damage caused by free radicals.',
        category: 'Vitamins',
        images: [
            'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1596751303335-ca42b3ca50c1?auto=format&fit=crop&q=80&w=600',
        ],
        price: 9.99
    },
];

export async function GET() {
    try {
        await dbConnect();

        // Check if products already exist to avoid duplication
        const count = await Product.countDocuments();
        if (count > 0) {
            return NextResponse.json({ message: 'Database already seeded', count });
        }

        await Product.insertMany(DUMMY_PRODUCTS);

        return NextResponse.json({ message: 'Database seeded successfully', count: DUMMY_PRODUCTS.length });
    } catch (error) {
        console.error('Error seeding database:', error);
        return NextResponse.json({ error: 'Failed to seed database' }, { status: 500 });
    }
}
